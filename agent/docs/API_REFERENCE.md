# Recruiter Agent — API Reference & Schema Specification

This document provides the complete API reference for the **FastAPI & Vercel Serverless Recruiter Agent Microservice**.

---

## Base URLs
- **Local Development**: `http://localhost:8080`
- **Vercel Serverless**: `/api` (Relative path handled via ASGI bridge)

---

## 1. Endpoints

### A. Chat Query (`POST /api/chat`)
Executes Graph RAG traversal + Guardrails + Generative Synthesis.

#### Request Body
```json
{
  "query": "How does CreatorsFlow solve OAuth token refresh concurrency?",
  "persona": "Tech Lead",
  "history": [
    { "role": "user", "text": "hi" },
    { "role": "agent", "text": "Hello! I am Muhammad Amaan's Recruiter Agent..." }
  ]
}
```

#### Response Body (`200 OK`)
```json
{
  "query": "How does CreatorsFlow solve OAuth token refresh concurrency?",
  "persona": "Tech Lead",
  "agent_response": "### CreatorsFlow — Multi-Platform Concurrency & Architecture\n\n* **Concurrency Guard**: Per-user-platform `asyncio.Lock` mutex store...",
  "is_live_gemini": true,
  "graph_trace": [
    { "hop": 1, "from": "CreatorsFlow", "relation": "IMPLEMENTS", "to": "asyncio.Lock Mutex Concurrency Guard" }
  ],
  "nodes_visited_count": 12,
  "seed_nodes": ["CreatorsFlow"]
}
```

---

### B. Streaming Chat Query (`POST /api/chat/stream`)
Streams response tokens in real-time using **Server-Sent Events (SSE)**.

#### Request Body
Same as `POST /api/chat`.

#### Response Stream (`text/event-stream`)
```
data: ### CreatorsFlow — Multi-Platform Concurrency

data: * **Concurrency Guard**: Per-user `asyncio.Lock`...

data: [DONE]
```

---

### C. Job Description Fit Analysis (`POST /api/fit-analysis`)
Evaluates raw Job Description text against candidate competencies in `knowledge_graph.json`.

#### Request Body
```json
{
  "jd_text": "We are looking for a Senior AI Systems Architect with experience in Multi-Agent Systems, FastAPI, and PyTorch..."
}
```

#### Response Body (`200 OK`)
```json
{
  "fit_score_percentage": 94,
  "matched_skills": ["Multi-Agent Orchestration", "FastAPI & Backend Concurrency", "PyTorch"],
  "relevant_projects": ["Policy Red-Teaming", "CreatorsFlow", "ResMind"],
  "matched_techniques": ["Asyncio.Lock Mutex Concurrency Guard", "Hierarchical RAG", "PyTorch MNRL"],
  "key_achievements": ["0.9700 Retrieval Accuracy@1", "99.27% Token Compression", "<450ms Latency"],
  "summary": "Muhammad Amaan exhibits a 94% direct skill and architectural alignment with this Job Description..."
}
```

---

### D. Knowledge Graph Topology (`GET /api/graph`)
Returns raw JSON Knowledge Graph topology for frontend visualizer component.

#### Response Body (`200 OK`)
```json
{
  "candidate": { ... },
  "nodes": [ ... ],
  "edges": [ ... ]
}
```

---

### E. Health Check (`GET /api/health`)
Returns microservice health, active model, and Gemini API status.

#### Response Body (`200 OK`)
```json
{
  "status": "online",
  "service": "Google ADK Recruiter Agent Microservice",
  "framework": "Google Agent Development Kit (ADK) & Google GenAI SDK",
  "platform": "Vercel Serverless / GCP Cloud Run",
  "candidate": "Muhammad Amaan",
  "model": "gemini-2.5-flash",
  "is_live_gemini_active": true
}
```
