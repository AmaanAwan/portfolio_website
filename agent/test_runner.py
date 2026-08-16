import os
import json
import time
from agent.recruiter_agent import RecruiterAgent

agent = RecruiterAgent()

test_matrix = [
    {
        "persona": "Tech Lead",
        "category": "Greeting / Opening",
        "query": "hi",
        "expected_elements": ["Tech Lead mode", "trigger areas", "Multi-Agent", "SPECTER2", "CreatorsFlow", "question"]
    },
    {
        "persona": "Tech Lead",
        "category": "Deep Architectural Dive",
        "query": "How does CreatorsFlow eliminate OAuth token refresh race conditions across concurrent async workers?",
        "expected_elements": ["asyncio.Lock", "TTL", "mutex", "PostgreSQL", "450ms", "mermaid"]
    },
    {
        "persona": "Tech Lead",
        "category": "Deep ML Dive",
        "query": "Explain the two-phase contrastive fine-tuning architecture for the SPECTER2 proximity embedder.",
        "expected_elements": ["BM25", "Cross-Encoder", "MNRL", "0.9700", "Accuracy@1", "Chunked Mean Pooling"]
    },
    {
        "persona": "HR Partner",
        "category": "Credentials & Education Factoid",
        "query": "What is Amaan's educational background, graduation timeline, and verified certifications?",
        "expected_elements": ["COMSATS", "June 2026", "DataCamp", "Google Cloud ADK", "Azure AI"]
    },
    {
        "persona": "HR Partner",
        "category": "Leadership & Collaboration",
        "query": "Tell me about Amaan's leadership experience as GDG Campus Director and his event initiatives.",
        "expected_elements": ["GDG", "50", "For the Love of AI", "DevFest"]
    },
    {
        "persona": "Founder",
        "category": "0-to-1 Product Execution",
        "query": "How did Amaan build CreatorsFlow from scratch, and what product problem does it solve for creators?",
        "expected_elements": ["CreatorsFlow", "0-to-1", "6 networks", "financial OS", "FastAPI", "React"]
    },
    {
        "persona": "Founder",
        "category": "Venture Builder Mindset",
        "query": "What is Agile & Metric and how does Amaan validate and ship AI prototypes?",
        "expected_elements": ["Agile & Metric", "incubator", "prototyping", "MVP", "workflow"]
    },
    {
        "persona": "Executive",
        "category": "Enterprise AI Governance & Risk",
        "query": "What are Amaan's qualifications in AI Governance, statutory risk management, and security?",
        "expected_elements": ["Policy Red-Teaming", "DataCamp", "Jan 2025", "99.27%", "NIDS", "99.65%"]
    },
    {
        "persona": "Executive",
        "category": "Cost Optimization & Enterprise ROI",
        "query": "How does his multi-agent architecture optimize LLM token costs and latency for enterprise deployment?",
        "expected_elements": ["TurnSummarizer", "99.27%", "token compression", "FastMCP SSE", "provenance"]
    }
]

results = []

print(f"Starting Comprehensive Agent Evaluation ({len(test_matrix)} Test Cases)...")
start_all = time.time()

for idx, test in enumerate(test_matrix, 1):
    print(f"\n--- Running Test {idx}/{len(test_matrix)}: [{test['persona']}] ({test['category']}) ---")
    q = test['query']
    persona = test['persona']
    t0 = time.time()
    
    res = agent.generate_response(q, persona=persona)
    latency = round(time.time() - t0, 2)
    
    text = res.get('agent_response', '')
    word_count = len(text.split())
    has_mermaid = "```mermaid" in text
    
    # Check elements
    matches = [el for el in test['expected_elements'] if el.lower() in text.lower()]
    match_score = round((len(matches) / len(test['expected_elements'])) * 100, 1)
    
    record = {
        "test_id": idx,
        "persona": persona,
        "category": test['category'],
        "query": q,
        "latency_sec": latency,
        "word_count": word_count,
        "has_mermaid": has_mermaid,
        "is_live_gemini": res.get('is_live_gemini'),
        "nodes_visited": res.get('nodes_visited_count'),
        "expected_elements": test['expected_elements'],
        "matched_elements": matches,
        "match_score": match_score,
        "response_preview": text[:300] + "..." if len(text) > 300 else text,
        "full_response": text
    }
    results.append(record)
    print(f"Latency: {latency}s | Words: {word_count} | Match Score: {match_score}% | Live Gemini: {res.get('is_live_gemini')}")

total_time = round(time.time() - start_all, 2)

report_data = {
    "total_tests": len(test_matrix),
    "total_execution_time_sec": total_time,
    "average_latency_sec": round(sum(r['latency_sec'] for r in results) / len(results), 2),
    "average_word_count": round(sum(r['word_count'] for r in results) / len(results), 1),
    "average_match_score": round(sum(r['match_score'] for r in results) / len(results), 1),
    "results": results
}

with open("agent_test_report.json", "w", encoding="utf-8") as f:
    json.dump(report_data, f, indent=2, ensure_ascii=False)

print(f"\n[OK] All {len(test_matrix)} tests completed in {total_time}s. Saved to agent_test_report.json")
