# Google ADK Autonomous Recruiter Agent

An enterprise-grade, multi-persona **Autonomous Recruiter Agent** representing **Muhammad Amaan**. Powered by the **Google Cloud Agent Development Kit (ADK)**, **Google GenAI SDK (`gemini-3.6-flash`)**, and a deterministic **Graph RAG (Retrieval-Augmented Generation)** traversal engine over **FastMCP**.

---

## 1. System Architecture

```mermaid
graph TD
    UserQuery[Recruiter Query / Job Description] --> FastAPI[FastAPI Serverless Gateway :8080]
    
    subgraph "Google Cloud ADK Orchestration Engine"
        FastAPI --> IntentRouter[Dynamic Intent & Persona Classifier]
        IntentRouter --> GraphRAG[GraphRAGEngine Multi-Hop Traversal]
        
        GraphRAG -->|Seed Matching & Multi-Hop Traversal| KG[(Knowledge Graph 42+ Nodes)]
        KG -->|Retrieved Entities & Edges| PromptBuilder[Adaptive Prompt & Config Builder]
        
        PromptBuilder -->|Persona Contract & Unconstrained Tokens| Gemini[Gemini 3.6 Flash Live Client]
        Gemini --> GroundingGuard[Grounding Evaluator & Provenance Guardrail]
    end
    
    GroundingGuard --> Output[Streaming SSE / JSON Response with HTML & Mermaid]
```

---

## 2. Core Capabilities & Architectural Pillars

### A. Multi-Persona Adaptive Depth Calibration
The agent dynamically shifts its technical vocabulary, metrics depth, and visual formatting based on the active recruiter persona:

| Persona Mode | Target Audience | Communication Focus | Output Artifacts |
| :--- | :--- | :--- | :--- |
| **Tech Lead** | CTOs, Lead Architects, Staff Eng | Concurrency mutexes (`asyncio.Lock`), loss formulations (PyTorch MNRL), IPC transports (FastMCP SSE), sub-450ms API parallelization | Mermaid Sequence & Flow Diagrams, typed AST interfaces |
| **HR Partner** | Technical Recruiters, People Ops | B.S. in AI (COMSATS June 2026), full-time availability, GDG Campus Director (50 devs), GCP ADK & Vertex AI certs | Credential bullet points, STAR stories, contact badges |
| **Founder** | Startup Founders, VP of Eng | 0-to-1 velocity, shipping production SaaS (**CreatorsFlow**), Agile & Metric incubator, full-stack autonomy | Business impact metrics, problem $\rightarrow$ solution framing |
| **Executive** | VPs of AI, Enterprise Directors | Statutory compliance (**Policy Red-Teaming**), cybersecurity anomaly detection (**NIDS ANN**), 99.27% token cost compression | Enterprise governance briefs, ROI benchmarks |

---

### B. Natural Prompt-Driven Structural Contracts (No Hard Truncation)
Unlike legacy implementations that artificially constrain `max_output_tokens` (which starves reasoning models like `gemini-3.6-flash` and triggers mid-sentence cutoffs), this engine provides **generous token ceilings (`3,000`–`4,000` tokens)** and enforces length gracefully through **Structural Word Contracts**:

- **Greetings & Casual Openings**: 1 warm welcome sentence + 1 role statement + 3 bulleted trigger areas + 1 closing call-to-action (~60–90 words).
- **Direct Factoids**: Direct single-paragraph answer with bolded facts (~40–70 words).
- **Deep Architectural Dives**: 3-part structured breakdown: `### Overview` $\rightarrow$ `### System Architecture & Mechanics (with Mermaid diagram)` $\rightarrow$ `### Verified Production Metrics` (~250–450 words).
- **Job Description (JD) Fit**: Match score summary $\rightarrow$ Top 3 matched competencies with project proof $\rightarrow$ Minor gaps & ramp-up plan (~150–250 words).

---

### C. Deterministic Graph RAG Engine
- **Entity Index**: 42+ interconnected nodes covering verified projects, industry experience, production skills, deep learning techniques, metrics, and certifications.
- **Multi-Hop Traversal**: Resolves indirect relationships (e.g. `policy_red_team` $\rightarrow$ `skill_ai_security_governance` $\rightarrow$ `cert_ai_security` DataCamp).
- **Zero Hallucination Guardrail**: Ensures every cited number (e.g. `0.9700 Accuracy@1`, `99.27% token compression`, `<450ms latency`) is grounded strictly in verified source data.

---

## 3. Tool Calling & FastMCP Interface

The microservice exposes typed tools for autonomous agent execution:

```python
# 1. Multi-Hop Graph RAG Traversal
query_knowledge_graph(query: str, max_hops: int = 2) -> Dict[str, Any]

# 2. Detailed Project Deep-Dive & Architecture Retrieval
get_project_deep_dive(project_id: str) -> Dict[str, Any]

# 3. Career Chronology & Leadership Scope
get_work_experience(company_or_role: str = "all") -> Dict[str, Any]

# 4. Automated Job Description Alignment & Gap Analysis
evaluate_job_description_fit(jd_text: str) -> Dict[str, Any]
```

---

## 4. API Endpoints & Serverless Integration

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/chat` | `POST` | Primary Graph RAG query endpoint with multi-turn conversation memory. |
| `/api/chat/stream` | `POST` | Server-Sent Events (SSE) token streaming for real-time terminal UI. |
| `/api/fit-analysis` | `POST` | Evaluates raw Job Description text against candidate knowledge graph. |
| `/api/graph` | `GET` | Returns raw JSON Knowledge Graph topology for frontend visualizer. |
| `/api/health` | `GET` | System health, model telemetry, and API status check. |

---

## 5. Local Setup & Running

```bash
# 1. Install Python dependencies
pip install -r requirements.txt

# 2. Configure environment
echo "GEMINI_API_KEY=your_key_here" >> .env
echo "GEMINI_MODEL=gemini-3.6-flash" >> .env

# 3. Launch agent microservice locally
python agent/server.py
# Server running at http://localhost:8080
```
