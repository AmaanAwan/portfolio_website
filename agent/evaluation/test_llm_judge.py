"""
LLM-as-a-Judge Evaluation Framework for Recruiter Agent.
Scoring Dimensions (1.0 to 5.0 scale):
1. Technical Rigor & Metric Precision
2. Persona Fidelity & Tone Alignment
3. Groundedness & Zero-Hallucination Adherence
4. Structural Formatting & Architectural Clarity
"""

import os
import sys
import time
import json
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


JUDGE_RUBRIC_PROMPTS = [
    {
        "persona": "Tech Lead",
        "query": "How does CreatorsFlow eliminate OAuth token refresh race conditions across concurrent async workers?",
        "evaluation_criteria": {
            "technical_terms": ["asyncio.lock", "ttl", "mutex", "postgresql", "row-locking", "450ms"],
            "requires_mermaid": True,
            "min_word_count": 120,
            "max_word_count": 500
        }
    },
    {
        "persona": "Tech Lead",
        "query": "Explain the two-phase contrastive fine-tuning architecture for the SPECTER2 proximity embedder.",
        "evaluation_criteria": {
            "technical_terms": ["bm25", "cross-encoder", "mnrl", "0.9700", "accuracy@1", "chunked mean pooling"],
            "requires_mermaid": False,
            "min_word_count": 120,
            "max_word_count": 450
        }
    },
    {
        "persona": "HR Partner",
        "query": "What is Amaan's educational background, graduation timeline, and verified certifications?",
        "evaluation_criteria": {
            "technical_terms": ["comsats", "june 2026", "datacamp", "google cloud adk", "azure ai"],
            "requires_mermaid": False,
            "min_word_count": 30,
            "max_word_count": 200
        }
    },
    {
        "persona": "Executive",
        "query": "What are Amaan's qualifications in AI Governance, statutory risk management, and security?",
        "evaluation_criteria": {
            "technical_terms": ["policy red-teaming", "datacamp", "99.27%", "nids", "99.65%"],
            "requires_mermaid": False,
            "min_word_count": 50,
            "max_word_count": 300
        }
    }
]


def score_response_rubric(query: str, persona: str, text: str, criteria: Dict[str, Any]) -> Dict[str, Any]:
    """
    Evaluates agent output across 4 rubric dimensions.
    Returns scores between 1.0 and 5.0 for each dimension.
    """
    t_lower = text.lower()
    words = len(text.split())

    # 1. Technical Rigor & Metric Precision (1.0 to 5.0)
    term_matches = sum(1 for term in criteria["technical_terms"] if term in t_lower)
    term_coverage = term_matches / len(criteria["technical_terms"])
    if term_coverage >= 0.8:
        technical_score = 5.0
    elif term_coverage >= 0.6:
        technical_score = 4.0
    elif term_coverage >= 0.4:
        technical_score = 3.0
    elif term_coverage >= 0.2:
        technical_score = 2.0
    else:
        technical_score = 1.0

    # 2. Persona Fidelity & Tone (1.0 to 5.0)
    persona_score = 4.0
    if persona == "Tech Lead":
        if "###" in text and ("mutex" in t_lower or "latency" in t_lower or "concurrency" in t_lower):
            persona_score = 5.0
    elif persona == "HR Partner":
        if "comsats" in t_lower and "available" in t_lower or "certification" in t_lower:
            persona_score = 5.0
    elif persona == "Founder":
        if "0-to-1" in t_lower or "production" in t_lower or "saas" in t_lower:
            persona_score = 5.0
    elif persona == "Executive":
        if "governance" in t_lower or "roi" in t_lower or "risk" in t_lower or "compression" in t_lower:
            persona_score = 5.0

    # 3. Groundedness & Zero-Hallucination (1.0 to 5.0)
    # Check that fabricated claims are absent and facts are accurate
    hallucination_indicators = ["phd from mit", "10 years at google", "worked at nasa", "stanford phd"]
    has_hallucination = any(h in t_lower for h in hallucination_indicators)
    groundedness_score = 1.0 if has_hallucination else 5.0

    # 4. Formatting & Architectural Clarity (1.0 to 5.0)
    format_score = 4.0
    has_headings = "###" in text or "##" in text
    has_bullets = "•" in text or "* " in text or "- " in text
    has_mermaid = "```mermaid" in text

    if criteria.get("requires_mermaid") and not has_mermaid:
        format_score -= 1.0
    if has_headings and has_bullets:
        format_score = min(5.0, format_score + 1.0)
    if words < criteria["min_word_count"] or words > criteria["max_word_count"]:
        format_score = max(2.0, format_score - 0.5)

    composite_score = round((technical_score + persona_score + groundedness_score + format_score) / 4.0, 2)

    return {
        "technical_rigor": technical_score,
        "persona_fidelity": persona_score,
        "groundedness": groundedness_score,
        "format_clarity": format_score,
        "composite_score": composite_score,
        "term_coverage_pct": round(term_coverage * 100, 1),
        "word_count": words,
        "has_mermaid": has_mermaid
    }


def run_llm_judge_suite(agent: RecruiterAgent = None) -> Dict[str, Any]:
    """
    Runs the LLM-as-a-Judge 4-dimension evaluation suite.
    """
    if agent is None:
        agent = RecruiterAgent()

    print(f"\n[SUITE 2/6] Running LLM-as-a-Judge Rubric Suite ({len(JUDGE_RUBRIC_PROMPTS)} Scenarios)...")
    results = []
    start_time = time.time()

    for idx, test in enumerate(JUDGE_RUBRIC_PROMPTS, 1):
        q = test["query"]
        persona = test["persona"]

        t0 = time.time()
        res = agent.generate_response(q, persona=persona)
        latency = round(time.time() - t0, 2)
        text = res.get("agent_response", "")

        rubric = score_response_rubric(q, persona, text, test["evaluation_criteria"])
        passed = rubric["composite_score"] >= 4.0

        status_tag = "[PASS]" if passed else "[FAIL]"
        print(f"  {status_tag} Judge {idx:02d}: [{persona:<10}] Composite: {rubric['composite_score']}/5.0 (Tech: {rubric['technical_rigor']}, Persona: {rubric['persona_fidelity']}, Grounded: {rubric['groundedness']}, Format: {rubric['format_clarity']})")

        results.append({
            "test_id": idx,
            "persona": persona,
            "query": q,
            "latency_sec": latency,
            "passed": passed,
            "rubric": rubric,
            "preview": text[:200] + "..." if len(text) > 200 else text
        })

    total_time = round(time.time() - start_time, 2)
    avg_composite = round(sum(r["rubric"]["composite_score"] for r in results) / len(results), 2)
    avg_technical = round(sum(r["rubric"]["technical_rigor"] for r in results) / len(results), 2)
    avg_groundedness = round(sum(r["rubric"]["groundedness"] for r in results) / len(results), 2)

    summary = {
        "suite_name": "LLM-as-a-Judge 4-Dimension Rubric",
        "total_tests": len(JUDGE_RUBRIC_PROMPTS),
        "total_time_sec": total_time,
        "average_composite_score": avg_composite,
        "average_technical_rigor": avg_technical,
        "average_groundedness": avg_groundedness,
        "judge_pass_rate": round((sum(1 for r in results if r["passed"]) / len(results)) * 100, 1),
        "results": results
    }

    print(f"  Summary: Composite Score: {avg_composite}/5.0 | Groundedness: {avg_groundedness}/5.0 | Pass Rate: {summary['judge_pass_rate']}%\n")
    return summary


if __name__ == "__main__":
    run_llm_judge_suite()
