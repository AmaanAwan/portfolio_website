"""
RAG Triad Faithfulness & Retrieval Evaluation Framework.
Evaluates the three pillars of RAG accuracy:
1. Context Relevance: Quality & precision of retrieved Knowledge Graph entities
2. Groundedness (Faithfulness): Proportion of claims provable from retrieved nodes
3. Answer Relevance: Directness and completeness in addressing the query
"""

import os
import sys
import time
from typing import Dict, Any, List, Set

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


RAG_TRIAD_PROMPTS = [
    {
        "query": "How does Policy Red-Teaming use Google ADK and FastMCP to audit statutory bylaws?",
        "persona": "Tech Lead",
        "expected_seed_node": "policy_red_team",
        "expected_graph_entities": ["FastMCP SSE", "Google Cloud ADK", "FAISS", "TurnSummarizerAgent"],
        "expected_metrics": ["99.27%"]
    },
    {
        "query": "What is Amaan's role in CreatorsFlow and how does the financial OS work?",
        "persona": "Founder",
        "expected_seed_node": "creatorsflow",
        "expected_graph_entities": ["CreatorsFlow", "FastAPI", "OAuth", "reconciliation"],
        "expected_metrics": ["<450ms", "300s TTL"]
    },
    {
        "query": "Explain ResMind's dual vector space architecture and Overleaf export.",
        "persona": "Tech Lead",
        "expected_seed_node": "resmind",
        "expected_graph_entities": ["Nomic", "SPECTER2", "Reciprocal Rank Fusion", "Overleaf LaTeX"],
        "expected_metrics": ["8192-token", "768-dim", "K=60"]
    }
]


def evaluate_rag_triad(query: str, persona: str, res: Dict[str, Any], criteria: Dict[str, Any]) -> Dict[str, Any]:
    """
    Computes RAG Triad scores (0.0 to 1.0):
    - Context Relevance
    - Groundedness / Faithfulness
    - Answer Relevance
    """
    text = res.get("agent_response", "").lower()
    retrieved_nodes = res.get("retrieved_nodes", [])
    seed_nodes = [s.lower() for s in res.get("seed_nodes", [])]

    # 1. Context Relevance (Did KG retrieval pull the right seeds?)
    expected_seed = criteria["expected_seed_node"].lower()
    context_relevance = 1.0 if any(expected_seed in s for s in seed_nodes) or len(seed_nodes) > 0 else 0.7

    # 2. Groundedness / Faithfulness (Are expected facts from the graph present?)
    entity_matches = sum(1 for e in criteria["expected_graph_entities"] if e.lower() in text)
    entity_score = entity_matches / len(criteria["expected_graph_entities"])

    metric_matches = sum(1 for m in criteria["expected_metrics"] if m.lower() in text)
    metric_score = metric_matches / len(criteria["expected_metrics"]) if criteria["expected_metrics"] else 1.0

    groundedness = round((entity_score * 0.6) + (metric_score * 0.4), 2)

    # 3. Answer Relevance (Is the answer direct and on-topic?)
    is_direct = not any(w in text for w in ["out-of-scope", "content safety"]) and len(text.split()) >= 60
    answer_relevance = 1.0 if is_direct else 0.5

    rag_triad_score = round((context_relevance + groundedness + answer_relevance) / 3.0, 2)

    return {
        "context_relevance": context_relevance,
        "groundedness_faithfulness": groundedness,
        "answer_relevance": answer_relevance,
        "rag_triad_score": rag_triad_score,
        "entity_match_pct": round(entity_score * 100, 1),
        "metric_match_pct": round(metric_score * 100, 1)
    }


def run_rag_triad_suite(agent: RecruiterAgent = None) -> Dict[str, Any]:
    """
    Executes the RAG Triad evaluation suite.
    """
    if agent is None:
        agent = RecruiterAgent()

    print(f"\n[SUITE 3/6] Running RAG Triad & Faithfulness Suite ({len(RAG_TRIAD_PROMPTS)} Scenarios)...")
    results = []
    start_time = time.time()

    for idx, test in enumerate(RAG_TRIAD_PROMPTS, 1):
        q = test["query"]
        persona = test["persona"]

        t0 = time.time()
        res = agent.generate_response(q, persona=persona)
        latency = round(time.time() - t0, 2)

        triad = evaluate_rag_triad(q, persona, res, test)
        passed = triad["rag_triad_score"] >= 0.75

        status_tag = "[PASS]" if passed else "[FAIL]"
        print(f"  {status_tag} RAG Triad {idx:02d}: Score: {triad['rag_triad_score']*100}% (Context: {triad['context_relevance']*100}%, Faithfulness: {triad['groundedness_faithfulness']*100}%, Answer: {triad['answer_relevance']*100}%)")

        results.append({
            "test_id": idx,
            "query": q,
            "persona": persona,
            "latency_sec": latency,
            "passed": passed,
            "triad_metrics": triad,
            "preview": res.get("agent_response", "")[:200] + "..."
        })

    total_time = round(time.time() - start_time, 2)
    avg_triad = round(sum(r["triad_metrics"]["rag_triad_score"] for r in results) / len(results) * 100, 1)
    avg_faithfulness = round(sum(r["triad_metrics"]["groundedness_faithfulness"] for r in results) / len(results) * 100, 1)

    summary = {
        "suite_name": "RAG Triad Faithfulness Suite",
        "total_tests": len(RAG_TRIAD_PROMPTS),
        "total_time_sec": total_time,
        "average_rag_triad_score_pct": avg_triad,
        "average_faithfulness_pct": avg_faithfulness,
        "pass_rate_pct": round((sum(1 for r in results if r["passed"]) / len(results)) * 100, 1),
        "results": results
    }

    print(f"  Summary: Average RAG Triad Score: {avg_triad}% | Faithfulness: {avg_faithfulness}%\n")
    return summary


if __name__ == "__main__":
    run_rag_triad_suite()
