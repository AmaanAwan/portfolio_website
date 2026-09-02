"""
Job Description (JD) Semantic Fit Regression Suite.
Evaluates candidate alignment, matched skills, relevant projects, and gap analysis across 5 distinct role profiles:
1. Lead AI Systems Architect
2. Distributed Backend & Concurrency Engineer
3. Full-Stack AI Engineer
4. Contrastive ML Research Engineer
5. Unrelated Non-Technical Role (Senior Corporate Tax Accountant)
"""

import os
import sys
import time
from typing import Dict, Any, List

eval_dir = os.path.dirname(os.path.abspath(__file__))
agent_dir = os.path.dirname(eval_dir)
root_dir = os.path.dirname(agent_dir)
for p in [eval_dir, agent_dir, root_dir]:
    if p not in sys.path:
        sys.path.insert(0, p)

try:
    from agent.tools import evaluate_job_description_fit
except ImportError:
    from tools import evaluate_job_description_fit


JD_PROFILES = [
    {
        "role_title": "Lead AI Systems Architect",
        "expected_score_range": (85, 99),
        "jd_text": """Senior AI Systems Architect
Requirements:
- Proven experience building Multi-Agent Systems and hierarchical RAG pipelines.
- Deep expertise with Google Cloud ADK, Gemini Pro/Flash, and FastMCP SSE architectures.
- Experience with vector retrieval denoising and token context window compression.
- Strong Python, FastAPI, and FAISS vector database integration.""",
        "expected_matched_projects": ["Policy Red-Teaming", "CreatorsFlow", "ResMind"]
    },
    {
        "role_title": "Distributed Backend & Concurrency Engineer",
        "expected_score_range": (82, 99),
        "jd_text": """Principal Backend Concurrency Engineer
Requirements:
- AsyncIO Python gateway architecture with distributed Lock / Mutex concurrency guards.
- Optimistic database row locking in PostgreSQL and multi-tenant RLS policies.
- Real-time third-party webhook ingestion (PubSubHubbub, HMAC SHA256 verification).
- Experience building parallel async I/O aggregation under 500ms latency.""",
        "expected_matched_projects": ["CreatorsFlow"]
    },
    {
        "role_title": "Full-Stack AI Engineer (React + FastAPI)",
        "expected_score_range": (82, 99),
        "jd_text": """Full-Stack AI Product Engineer
Requirements:
- Strong full-stack autonomy: Modern React, Tailwind CSS, TypeScript frontend with async FastAPI backends.
- Experience prototyping 0-to-1 SaaS applications, creator platforms, or productivity tools.
- Integration with third-party social APIs (YouTube, Meta, TikTok, Shopify).
- Familiarity with Supabase, PostgreSQL, and serverless architectures.""",
        "expected_matched_projects": ["CreatorsFlow", "Agile & Metric"]
    },
    {
        "role_title": "Contrastive ML Research Engineer",
        "expected_score_range": (80, 99),
        "jd_text": """Machine Learning Retrieval Research Engineer
Requirements:
- Contrastive learning, bi-encoder fine-tuning, and PyTorch Multiple Negatives Ranking Loss (MNRL).
- Domain lexical mining with BM25 Okapi and cross-encoder denoising.
- Metric optimization for Accuracy@1 and Recall@K on dense document retrieval benchmarks.
- GPU VRAM footprint optimization and long-context Chunked Mean Pooling.""",
        "expected_matched_projects": ["Fine-tuned SPECTER2 Proximity Embedder", "ResMind"]
    },
    {
        "role_title": "Senior Corporate Tax Accountant (Unrelated Role)",
        "expected_score_range": (0, 75),
        "jd_text": """Senior Corporate Tax Accountant & Financial Auditor
Requirements:
- 7+ years of GAAP and IFRS statutory tax compliance.
- Preparation of quarterly 10-Q and 10-K SEC statutory filings.
- Multi-jurisdictional sales tax auditing and corporate payroll taxation.
- CPA certification required. No software or AI background needed.""",
        "expected_matched_projects": []
    }
]


def run_jd_matrix_suite() -> Dict[str, Any]:
    """
    Executes the Job Description Semantic Fit regression matrix.
    """
    print(f"\n[SUITE 6/6] Running Job Description (JD) Semantic Fit Regression Suite ({len(JD_PROFILES)} Profiles)...")
    results = []
    start_time = time.time()

    for idx, profile in enumerate(JD_PROFILES, 1):
        role = profile["role_title"]
        min_score, max_score = profile["expected_score_range"]

        t0 = time.time()
        analysis = evaluate_job_description_fit(profile["jd_text"])
        latency = round(time.time() - t0, 2)

        score = analysis.get("fit_score_percentage", 0)
        is_in_range = min_score <= score <= max_score

        status_tag = "[PASS]" if is_in_range else "[FAIL]"
        print(f"  {status_tag} Role {idx:02d}: {role:<45} -> Fit: {score}% (Expected: {min_score}–{max_score}%, {latency}s)")

        results.append({
            "test_id": idx,
            "role_title": role,
            "fit_score": score,
            "expected_range": [min_score, max_score],
            "passed": is_in_range,
            "matched_skills": analysis.get("matched_skills", []),
            "relevant_projects": analysis.get("relevant_projects", []),
            "key_achievements": analysis.get("key_achievements", []),
            "summary_preview": analysis.get("summary", "")[:180] + "..."
        })

    total_time = round(time.time() - start_time, 2)
    pass_rate = round((sum(1 for r in results if r["passed"]) / len(results)) * 100, 1)

    summary = {
        "suite_name": "Job Description (JD) Semantic Fit Matrix",
        "total_profiles_evaluated": len(JD_PROFILES),
        "total_time_sec": total_time,
        "matrix_pass_rate_pct": pass_rate,
        "results": results
    }

    print(f"  Summary: JD Regression Pass Rate: {pass_rate}% | Time: {total_time}s\n")
    return summary


if __name__ == "__main__":
    run_jd_matrix_suite()
