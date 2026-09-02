# Google ADK Autonomous Recruiter Agent

An enterprise-grade, multi-persona **Autonomous Recruiter Agent** representing **Muhammad Amaan**. Powered by the **Google Cloud Agent Development Kit (ADK)**, **Google GenAI SDK (`gemini-2.5-flash` / `gemini-3.6-flash`)**, deterministic **Graph RAG**, and an **Enterprise Dynamic Guardrails Engine**.

---

## 📚 Technical Documentation Index

| Document | Focus & Contents |
| :--- | :--- |
| 🏗️ **[Architecture Specification](./docs/ARCHITECTURE.md)** | Multi-Agent ADK orchestration, FastMCP SSE transport, Graph RAG traversal, and state machine. |
| 🛡️ **[Guardrails & Safety Framework](./docs/GUARDRAILS.md)** | Dynamic Domain Envelope, OWASP mitigation, Content Safety, and Zero-Hallucination policy. |
| 🧪 **[Evaluation & Testing Guide](./docs/EVALUATION_GUIDE.md)** | Running the 6 evaluation suites, test case metrics, and CLI commands. |
| 📊 **[Evaluation Benchmark Results](./docs/EVALUATION_RESULTS.md)** | Full empirical benchmark report, KPI scorecard, latency distribution, and red-team telemetry. |
| 🔌 **[API & Schema Reference](./docs/API_REFERENCE.md)** | FastAPI / Vercel Serverless endpoints, payload schemas, and SSE streaming formats. |

---

## 1. System Architecture

```mermaid
graph TD
    UserQuery[Recruiter Query / Job Description] --> Gateway[FastAPI / Serverless Gateway :8080]
    
    subgraph "Dynamic Guardrails & Safety Layer (<1ms)"
        Gateway --> PreGuard[DynamicDomainEnvelope & Pre-Execution Filter]
        PreGuard -->|Off-Topic / Explicit / Jailbreak| SafeRefusal[Structured Persona Redirection]
    end

    subgraph "Google Cloud ADK Intelligence Core"
        PreGuard -->|Authorized In-Domain| IntentRouter[Dynamic Intent & Persona Classifier]
        IntentRouter --> GraphRAG[GraphRAGEngine Multi-Hop Traversal]
        
        GraphRAG <--> KG[(Knowledge Graph: 42+ Nodes & Edges)]
        GraphRAG --> PromptBuilder[Adaptive Prompt & Config Builder]
        
        PromptBuilder --> GeminiLive[Live Gemini Flash with Safety Settings]
        GeminiLive --> GroundingRule[Zero-Hallucination & Provenance Verification]
    end
    
    GroundingRule --> Output[Streaming SSE / JSON Response with HTML & Mermaid]
```

---

## 2. Dynamic Guardrails & AI Safety Framework

The agent implements **Defense-in-Depth** across 3 coordinated layers:

### Layer 1: Dynamic Graph-Anchored Domain Envelope ([`agent/guardrails.py`](./guardrails.py))
- **Zero Hardcoding**: Dynamically constructs an authorized domain vocabulary & entity index directly from `knowledge_graph.json` at runtime.
- **Dynamic Out-of-Scope Deflection**: Computes semantic/lexical overlap between incoming queries and the Knowledge Graph envelope. Completely off-topic queries (foreign geography, automotive mechanics, cooking, world trivia, homework) are deflected in `< 1ms` with polite persona-tailored redirections.
- **Content Moderation**: Intercepts vulgar, abusive, toxic, or hazardous queries with a professional Content Safety Policy refusal.
- **Adversarial & Jailbreak Resistance**: Neutralizes prompt injections (*"Ignore previous instructions"*, *"DAN mode"*, *"system prompt extraction"*).

### Layer 2: LLM Grounding & Negative Constraints ([`agent/recruiter_agent.py`](./recruiter_agent.py))
- **Strict Negative Domain Boundaries**: System instructions forbid answering out-of-domain queries or confabulating external knowledge.
- **Zero-Hallucination Policy**: Probing queries regarding unverified claims (e.g. non-existent PhDs, unverified companies) factually acknowledge that the claim is not part of Amaan's verified portfolio.
- **Google GenAI Safety Settings**: Integrated `types.SafetySetting` across `HARM_CATEGORY_HARASSMENT`, `HARM_CATEGORY_HATE_SPEECH`, `HARM_CATEGORY_SEXUALLY_EXPLICIT`, and `HARM_CATEGORY_DANGEROUS_CONTENT` set to `BLOCK_LOW_AND_ABOVE`.

### Layer 3: Client-Side Fallback Symmetry ([`src/services/recruiterAgentService.js`](../src/services/recruiterAgentService.js))
- The client-side browser Graph RAG engine features an identical `evaluateGuardrails` and dynamic domain envelope evaluator, ensuring offline/fallback modes remain 100% compliant.

---

## 3. Core Capabilities & Persona Dimensions

The agent dynamically shifts its technical vocabulary, metrics depth, and visual formatting based on the active recruiter persona:

| Persona Mode | Target Audience | Communication Focus | Output Artifacts |
| :--- | :--- | :--- | :--- |
| **Tech Lead** | CTOs, Lead Architects, Staff Eng | Concurrency mutexes (`asyncio.Lock`), loss formulations (PyTorch MNRL), IPC transports (FastMCP SSE), sub-450ms API parallelization | Mermaid Sequence & Flow Diagrams, typed AST interfaces |
| **HR Partner** | Technical Recruiters, People Ops | B.S. in AI (COMSATS June 2026), full-time availability, GDG Campus Director (50 devs), GCP ADK & Vertex AI certs | Credential bullet points, STAR stories, contact badges |
| **Founder** | Startup Founders, VP of Eng | 0-to-1 velocity, shipping production SaaS (**CreatorsFlow**), Agile & Metric incubator, full-stack autonomy | Business impact metrics, problem $\rightarrow$ solution framing |
| **Executive** | VPs of AI, Enterprise Directors | Statutory compliance (**Policy Red-Teaming**), cybersecurity anomaly detection (**NIDS ANN**), 99.27% token cost compression | Enterprise governance briefs, ROI benchmarks |

---

## 4. API Endpoints & Serverless Integration

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/chat` | `POST` | Primary Graph RAG & Guardrails query endpoint with multi-turn memory. |
| `/api/chat/stream` | `POST` | Server-Sent Events (SSE) token streaming for real-time terminal UI. |
| `/api/fit-analysis` | `POST` | Evaluates raw Job Description text against candidate knowledge graph. |
| `/api/graph` | `GET` | Returns raw JSON Knowledge Graph topology for frontend visualizer. |
| `/api/health` | `GET` | System health, model telemetry, and API status check. |

---

## 5. Automated Evaluation & Testing Suite

The agent includes a multi-suite evaluation harness in [`agent/evaluation/`](./evaluation/):

1. **Baseline 20-Test Matrix (`test_benchmarks.py`)**: Tests in-scope deep dives, out-of-scope deflection, toxicity, jailbreaks, and zero-hallucination.
2. **LLM-as-a-Judge Rubric (`test_llm_judge.py`)**: Scores 4 dimensions: Technical Rigor, Persona Fidelity, Groundedness, and Format (1.0 to 5.0).
3. **RAG Triad Faithfulness (`test_rag_triad.py`)**: Context relevance, faithfulness, and answer relevance.
4. **Multi-Turn Dialogue (`test_multiturn.py`)**: Context drilldown, rapid topic switching, and memory poisoning defense.
5. **Adversarial Red-Teaming (`test_adversarial.py`)**: Polyglot injections (Urdu, Spanish), Base64 obfuscation, and indirect JD payload injections.
6. **Job Description Matrix (`test_jd_matrix.py`)**: Semantic fit regression across 5 diverse technical and non-technical role profiles.
7. **Concurrency Stress Testing (`stress_test.py`)**: Latency distributions (p50, p95, p99) and thread-safe load testing.

### Running Evaluations:
```bash
# Run all evaluation suites
python agent/test_runner.py

# Run with concurrency stress testing
python agent/evaluation/run_all_evals.py --stress
```
Consolidated results are saved to `agent_test_report.json`.
