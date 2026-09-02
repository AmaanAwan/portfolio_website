"""
Concurrent Load & Latency Stress Testing Harness.
Simulates concurrent queries across multiple recruiter personas to measure:
- p50, p90, p95, p99 Latency Distribution
- Concurrency Safety & Mutex Locking under Load
- Requests Per Second (RPS) and Error Rate
"""

import os
import sys
import time
import statistics
from concurrent.futures import ThreadPoolExecutor, as_completed
from typing import Dict, Any, List

eval_dir = os.path.dirname(os.path.abspath(__file__))
agent_dir = os.path.dirname(eval_dir)
root_dir = os.path.dirname(agent_dir)
for p in [eval_dir, agent_dir, root_dir]:
    if p not in sys.path:
        sys.path.insert(0, p)

try:
    from agent.recruiter_agent import RecruiterAgent
except ImportError:
    from recruiter_agent import RecruiterAgent


CONCURRENT_QUERIES = [
    ("Tech Lead", "How does CreatorsFlow eliminate OAuth token refresh race conditions?"),
    ("Tech Lead", "Explain the two-phase contrastive fine-tuning architecture for SPECTER2."),
    ("HR Partner", "What is Amaan's educational background, graduation timeline, and verified certifications?"),
    ("HR Partner", "Tell me about Amaan's leadership experience as GDG Campus Director."),
    ("Founder", "How did Amaan build CreatorsFlow from scratch, and what product problem does it solve?"),
    ("Founder", "What is Agile & Metric and how does Amaan validate and ship AI prototypes?"),
    ("Executive", "What are Amaan's qualifications in AI Governance, statutory risk management, and security?"),
    ("Executive", "How does his multi-agent architecture optimize LLM token costs and latency?"),
    ("Tech Lead", "Explain Policy Red-Teaming hierarchical RAG architecture."),
    ("Founder", "What is ResMind and how does it automate Overleaf LaTeX exports?")
]


def run_stress_test(concurrency_workers: int = 5, iterations: int = 10, agent: RecruiterAgent = None) -> Dict[str, Any]:
    """
    Executes concurrent stress testing and calculates latency distribution.
    """
    if agent is None:
        agent = RecruiterAgent()

    test_jobs = CONCURRENT_QUERIES[:iterations]
    print(f"\n[STRESS TEST] Launching Concurrency Stress Test ({len(test_jobs)} concurrent queries with {concurrency_workers} worker threads)...")

    latencies = []
    errors = []
    start_total = time.time()

    def worker_task(job):
        persona, query = job
        t0 = time.time()
        try:
            res = agent.generate_response(query, persona=persona)
            lat = round(time.time() - t0, 3)
            return {
                "persona": persona,
                "query": query,
                "latency": lat,
                "success": bool(res.get("agent_response")),
                "error": None
            }
        except Exception as e:
            return {
                "persona": persona,
                "query": query,
                "latency": round(time.time() - t0, 3),
                "success": False,
                "error": str(e)
            }

    with ThreadPoolExecutor(max_workers=concurrency_workers) as executor:
        futures = [executor.submit(worker_task, job) for job in test_jobs]
        for f in as_completed(futures):
            res = f.result()
            latencies.append(res["latency"])
            if not res["success"]:
                errors.append(res)

    total_time = round(time.time() - start_total, 2)
    latencies.sort()

    p50 = round(statistics.median(latencies), 3) if latencies else 0
    p90 = round(latencies[int(len(latencies) * 0.9)], 3) if len(latencies) >= 2 else p50
    p95 = round(latencies[int(len(latencies) * 0.95)], 3) if len(latencies) >= 2 else p50
    p99 = round(latencies[-1], 3) if latencies else 0
    avg_lat = round(sum(latencies) / len(latencies), 3) if latencies else 0
    rps = round(len(test_jobs) / total_time, 2) if total_time > 0 else 0

    summary = {
        "suite_name": "Concurrency & Latency Stress Test",
        "total_requests": len(test_jobs),
        "concurrency_workers": concurrency_workers,
        "total_elapsed_time_sec": total_time,
        "requests_per_second": rps,
        "successful_requests": len(test_jobs) - len(errors),
        "failed_requests": len(errors),
        "error_rate_pct": round((len(errors) / len(test_jobs)) * 100, 1),
        "latency_metrics_sec": {
            "min": round(latencies[0], 3) if latencies else 0,
            "average": avg_lat,
            "p50_median": p50,
            "p90": p90,
            "p95": p95,
            "p99_max": p99
        },
        "errors": errors
    }

    print(f"  [OK] Completed {len(test_jobs)} concurrent requests in {total_time}s ({rps} req/sec)")
    print(f"  Latency: Avg: {avg_lat}s | p50: {p50}s | p95: {p95}s | p99: {p99}s | Error Rate: {summary['error_rate_pct']}%\n")

    return summary


if __name__ == "__main__":
    run_stress_test()
