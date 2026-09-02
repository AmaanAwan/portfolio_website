# Google ADK Recruiter Agent — Architecture Specification

This document details the engineering architecture, multi-agent orchestration, Graph RAG traversal engine, and data flow mechanisms powering **Muhammad Amaan's Autonomous Recruiter Agent**.

---

## 1. System Overview & End-to-End Data Flow

```mermaid
graph TD
    Client[React 19 SPA / Terminal UI] -->|POST /api/chat or SSE /api/chat/stream| Gateway[FastAPI Serverless Microservice]

    subgraph "Layer 1: Pre-Execution Guardrail & Envelope (<1ms)"
        Gateway --> Envelope[DynamicDomainEnvelope Indexer]
        Envelope --> SafetyScanner[Toxicity & Injection Scanner]
        SafetyScanner -->|Blocked| DeflectResp[Persona-Tailored Structured Deflection]
    end

    subgraph "Layer 2: Knowledge Graph Traversal Core"
        SafetyScanner -->|Authorized| IntentClassifier[Intent Classifier: Greeting / Factoid / Deep Dive]
        IntentClassifier --> GraphRAG[GraphRAGEngine Multi-Hop Search]
        GraphRAG <--> KGTopology[(Knowledge Graph: 42+ Entities & Edges)]
    end

    subgraph "Layer 3: Generative Synthesis & ADK Core"
        GraphRAG --> PromptEngine[Adaptive Prompt & Word Budget Contract]
        PromptEngine --> GenAIClient[Google GenAI SDK: Gemini Flash Engine]
        GenAIClient --> SafetySettings[types.SafetySetting BLOCK_LOW_AND_ABOVE]
        SafetySettings --> GroundingValidator[Zero-Hallucination Provenance Rule]
    end

    GroundingValidator --> Output[Markdown Stream with Structured Headings & Mermaid]
    DeflectResp --> Client
    Output --> Client
```

---

## 2. Core Architectural Pillars

### A. Dynamic Knowledge-Graph-Anchored RAG
- **Graph Topology**: Represents candidate capabilities as a typed, directed multigraph comprising:
  - `PROJECT` nodes (CreatorsFlow, Policy Red-Teaming, ResMind, SPECTER2 Fine-Tune, NIDS ANN, Deepfake Detector).
  - `EXPERIENCE` nodes (Agile & Metric, RezinX/CreatorsFlow, Zimli Technologies, GDG Campus Directorate).
  - `SKILL` & `TECHNIQUE` nodes (asyncio.Lock mutexes, contrastive learning, hierarchical RAG, FAISS vector indexing).
  - `METRIC` nodes (`0.9700 Accuracy@1`, `99.27% token compression`, `99.65% classification accuracy`, `<450ms latency`).
- **Multi-Hop Traversal**: Resolves relational entity paths across 2 hops, joining projects to techniques and verified production outcomes.

---

### B. Multi-Persona Adaptive Synthesis
The agent dynamically modulates its vocabulary, metrics depth, and visual artifacts across 4 recruiter persona modes:

| Persona Mode | Audience Profile | Key Technical Focus | Output Artifacts |
| :--- | :--- | :--- | :--- |
| **Tech Lead** | CTOs, Principal Architects, Staff Engineers | Concurrency mutexes (`asyncio.Lock`), loss formulations (PyTorch MNRL), IPC transports (FastMCP SSE), sub-450ms API parallelization | Mermaid Sequence & Flow Diagrams, typed AST interfaces |
| **HR Partner** | Technical Recruiters, People Ops | B.S. in AI (COMSATS June 2026), full-time availability, GDG Campus Director (50 devs), GCP ADK & Vertex AI certs | Credential bullet points, STAR stories, contact badges |
| **Founder** | Startup Founders, VP of Eng | 0-to-1 velocity, shipping production SaaS (**CreatorsFlow**), Agile & Metric incubator, full-stack autonomy | Business impact metrics, problem $\rightarrow$ solution framing |
| **Executive** | VPs of AI, Enterprise Directors | Statutory compliance (**Policy Red-Teaming**), cybersecurity anomaly detection (**NIDS ANN**), 99.27% token cost compression | Enterprise governance briefs, ROI benchmarks |

---

### C. Structural Word Budget Contracts (No Mid-Sentence Truncation)
Reasoning models require token headroom to deliberate internally. Rather than constraining `max_output_tokens` (which causes abrupt mid-sentence cutoffs), this system sets high token ceilings (`3,000`–`4,000` tokens) and regulates output length through **Prompt-Driven Structural Word Contracts**:
- **Greetings & Casual Openings**: ~60–90 words (Welcome + Role + 3 Persona Triggers + CTA).
- **Direct Factoids**: ~40–70 words (Direct factual answer with bolded keywords).
- **Deep Technical Inquiries**: ~250–450 words (System Architecture $\rightarrow$ Technical Mechanics $\rightarrow$ Verified Metrics + Mermaid Diagram).
- **Job Description Evaluations**: ~150–250 words (Fit percentage + Top 3 project proofs + Ramp-up plan).

---

### D. Concurrency & FastMCP Integration
- **Concurrency Safety**: Employs per-user `asyncio.Lock` protection with a 300s TTL pre-expiry buffer to eliminate OAuth token refresh collisions across concurrent asynchronous tasks.
- **FastMCP Transport**: Async Server-Sent Events (SSE) HTTP bridge over port `8090` eliminating blocking stdio deadlocks during multi-agent tool execution.
