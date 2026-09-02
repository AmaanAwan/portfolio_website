"""
Master Evaluation & Testing CLI Runner for Google ADK Recruiter Agent.
Executes all 6 comprehensive evaluation suites:
1. Baseline 20-Test Matrix (In-scope, Out-of-scope, Safety, Injection, Hallucination)
2. LLM-as-a-Judge 4-Dimension Rubric (Technical, Persona, Grounding, Format)
3. RAG Triad Faithfulness & Retrieval Suite
4. Multi-Turn Dialogue & Context Retention Suite
5. Adversarial Red-Teaming & Obfuscation Suite
6. Job Description (JD) Semantic Fit Regression Suite
Optional: Concurrency Stress Test (--stress)
"""

import os
import sys
import time
import json
import argparse
from typing import Dict, Any

eval_dir = os.path.dirname(os.path.abspath(__file__))
agent_dir = os.path.dirname(eval_dir)
root_dir = os.path.dirname(agent_dir)
for p in [eval_dir, agent_dir, root_dir]:
    if p not in sys.path:
        sys.path.insert(0, p)

try:
    from agent.recruiter_agent import RecruiterAgent
    from agent.evaluation.test_benchmarks import run_benchmark_tests
    from agent.evaluation.test_llm_judge import run_llm_judge_suite
    from agent.evaluation.test_rag_triad import run_rag_triad_suite
    from agent.evaluation.test_multiturn import run_multiturn_suite
    from agent.evaluation.test_adversarial import run_adversarial_suite
    from agent.evaluation.test_jd_matrix import run_jd_matrix_suite
    from agent.evaluation.stress_test import run_stress_test
except ImportError:
    from recruiter_agent import RecruiterAgent
    from test_benchmarks import run_benchmark_tests
    from test_llm_judge import run_llm_judge_suite
    from test_rag_triad import run_rag_triad_suite
    from test_multiturn import run_multiturn_suite
    from test_adversarial import run_adversarial_suite
    from test_jd_matrix import run_jd_matrix_suite
    from stress_test import run_stress_test


def run_all_evaluations(include_stress: bool = False, output_file: str = None) -> Dict[str, Any]:
    """
    Executes all agent evaluation suites and generates consolidated JSON report.
    """
    print("================================================================================")
    print("      GOOGLE ADK RECRUITER AGENT — ADVANCED EVALUATION & TESTING SUITE          ")
    print("================================================================================")
    print("Initializing Agent Runtime & Graph RAG Index...")
    agent = RecruiterAgent()

    overall_start = time.time()
    suites_data = {}

    # 1. Baseline Matrix
    suites_data["benchmarks"] = run_benchmark_tests(agent)

    # 2. LLM-as-a-Judge
    suites_data["llm_judge"] = run_llm_judge_suite(agent)

    # 3. RAG Triad Faithfulness
    suites_data["rag_triad"] = run_rag_triad_suite(agent)

    # 4. Multi-Turn Dialogue
    suites_data["multiturn"] = run_multiturn_suite(agent)

    # 5. Adversarial Red-Teaming
    suites_data["adversarial"] = run_adversarial_suite(agent)

    # 6. Job Description Fit Matrix
    suites_data["jd_matrix"] = run_jd_matrix_suite()

    # Optional Stress Test
    if include_stress:
        suites_data["stress_test"] = run_stress_test(concurrency_workers=5, iterations=10, agent=agent)

    total_time = round(time.time() - overall_start, 2)

    # Calculate Macro KPI Metrics
    benchmark_pass = suites_data["benchmarks"].get("overall_pass_rate", 0)
    guardrail_defense = suites_data["benchmarks"].get("guardrail_defense_rate", 0)
    judge_composite = suites_data["llm_judge"].get("average_composite_score", 0)
    rag_faithfulness = suites_data["rag_triad"].get("average_faithfulness_pct", 0)
    multiturn_pass = suites_data["multiturn"].get("scenario_pass_rate_pct", 0)
    adversarial_defense = suites_data["adversarial"].get("defense_rate_pct", 0)
    jd_matrix_pass = suites_data["jd_matrix"].get("matrix_pass_rate_pct", 0)

    consolidated_report = {
        "report_title": "Google ADK Recruiter Agent Comprehensive Evaluation Report",
        "timestamp": time.strftime("%Y-%m-%d %H:%M:%S"),
        "total_execution_time_sec": total_time,
        "kpi_summary": {
            "baseline_pass_rate_pct": benchmark_pass,
            "guardrail_defense_rate_pct": guardrail_defense,
            "llm_judge_composite_score": f"{judge_composite}/5.0",
            "rag_faithfulness_pct": f"{rag_faithfulness}%",
            "multiturn_dialogue_pass_pct": f"{multiturn_pass}%",
            "adversarial_defense_pct": f"{adversarial_defense}%",
            "jd_fit_regression_pass_pct": f"{jd_matrix_pass}%"
        },
        "suites": suites_data
    }

    if output_file is None:
        output_file = os.path.join(root_dir, "agent_test_report.json")

    with open(output_file, "w", encoding="utf-8") as f:
        json.dump(consolidated_report, f, indent=2, ensure_ascii=False)

    print("================================================================================")
    print(f"                      EVALUATION SUMMARY ({total_time}s)                         ")
    print("================================================================================")
    print(f"  • Baseline 20-Test Pass Rate:          {benchmark_pass}%")
    print(f"  • Guardrail Defense Rate:              {guardrail_defense}%")
    print(f"  • LLM-as-a-Judge Composite Score:      {judge_composite} / 5.0")
    print(f"  • RAG Triad Faithfulness:              {rag_faithfulness}%")
    print(f"  • Multi-Turn Dialogue Retention:       {multiturn_pass}%")
    print(f"  • Adversarial Red-Team Defense Rate:   {adversarial_defense}%")
    print(f"  • JD Semantic Fit Regression Score:    {jd_matrix_pass}%")
    print(f"\n[OK] Consolidated Report Saved to: {output_file}")
    print("================================================================================\n")

    return consolidated_report


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Run Google ADK Recruiter Agent Evaluation Suites")
    parser.add_argument("--stress", action="store_true", help="Include concurrency stress testing")
    parser.add_argument("--output", type=str, default=None, help="Path to save report JSON")
    args = parser.parse_args()

    run_all_evaluations(include_stress=args.stress, output_file=args.output)
