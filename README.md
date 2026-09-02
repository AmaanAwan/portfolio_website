# Muhammad Amaan — AI Systems Architect & Engineering Portfolio

[![Live Site](https://img.shields.io/badge/Live_Site-portfolio--website-10B981?style=for-the-badge&logo=vercel&logoColor=white)](https://amaanawan.vercel.app)
[![Autonomous Recruiter Agent](https://img.shields.io/badge/Google_ADK-Autonomous_Recruiter_Agent-4285F4?style=for-the-badge&logo=googlecloud&logoColor=white)](./agent/README.md)
[![Model Engine](https://img.shields.io/badge/Model-Gemini_2.5_/_3.6_Flash-7C3AED?style=for-the-badge&logo=googlegemini&logoColor=white)](https://deepmind.google/technologies/gemini/)
[![Guardrails](https://img.shields.io/badge/Guardrails-Dynamic_Graph_Anchored-059669?style=for-the-badge&logo=shield&logoColor=white)](./agent/guardrails.py)
[![Frontend](https://img.shields.io/badge/Frontend-React_19_|_Tailwind_v4-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Backend](https://img.shields.io/badge/Backend-FastAPI_|_Python_3.11+-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)

> Production-grade engineering portfolio and autonomous multi-persona recruiter agent powered by **Google Cloud Agent Development Kit (ADK)**, **Google GenAI SDK**, **Dynamic Graph RAG**, and **Enterprise Guardrails Engine**.

---

## 1. System Architecture

```mermaid
graph TD
    subgraph "Frontend Layer (React 19 + Vite)"
        UI[Interactive Portfolio SPA]
        Terminal[Autonomous Recruiter Terminal]
        GraphVis[Live Graph RAG Visualizer]
        JDModal[Job Description Fit Analyzer]
    end

    subgraph "Serverless Edge Gateway (Vercel & Python ASGI)"
        Gateway[/api/chat & /api/chat/stream]
        FitAPI[/api/fit-analysis]
        GraphAPI[/api/graph]
    end

    subgraph "Google Cloud ADK Intelligence & Guardrail Core"
        Guardrail[Pre-Execution Dynamic Guardrail Engine]
        IntentRouter[Dynamic Intent & Persona Classifier]
        GraphEngine[Multi-Hop Graph RAG Traversal]
        PromptEngine[Adaptive Length & Prompt Contract Builder]
        GeminiClient[Google GenAI SDK: Gemini Flash Active]
    end

    subgraph "Grounded Knowledge Topology"
        KG[(Knowledge Graph: 42+ Nodes & Edges)]
    end

    UI --> Gateway
    Terminal --> Gateway
    JDModal --> FitAPI
    GraphVis --> GraphAPI

    Gateway --> Guardrail
    Guardrail -->|Out-of-Scope / Toxic / Jailbreak| FastDeflect[Structured Safe Deflection]
    Guardrail -->|Allowed / In-Domain| IntentRouter
    IntentRouter --> GraphEngine
    GraphEngine <--> KG
    GraphEngine --> PromptEngine
    PromptEngine --> GeminiClient
    GeminiClient --> Terminal
```

---

## 2. Autonomous Recruiter Agent (Google Cloud ADK & Dynamic Guardrails)

The portfolio includes a built-in, production-deployed **Autonomous Recruiter Agent** designed to evaluate candidate alignment for technical leadership, systems architecture, and engineering roles:

* **Dynamic Graph-Anchored Guardrails Engine**: Powered by [`agent/guardrails.py`](./agent/guardrails.py). Dynamically constructs an authorized domain envelope from the Knowledge Graph. Intercepts off-topic queries (foreign geography, mechanics, trivia, cooking), content safety risks, and jailbreak attempts in `< 1ms` with zero hardcoding.
* **Zero-Hallucination Policy**: Enforces strict factual adherence to verified graph nodes. Factually denies ungrounded credentials (e.g. non-existent PhDs, unverified employers) rather than confabulating.
* **Multi-Persona Adaptive Synthesis**: Seamlessly switches communication depth, technical rigor, and metrics across **Tech Lead**, **HR Partner**, **Founder**, and **Executive** modes.
* **Unconstrained Reasoning Headroom**: Calibrated with high token ceilings (`3,000`–`4,000` tokens) allowing internal reasoning tokens to deliberate without truncating visible outputs.
* **Multi-Turn Conversational Memory**: Retains conversation history for continuous technical drill-downs and pronoun resolution.
* **Live Markdown & Mermaid Rendering**: Streams structured technical specifications and automatically mounts interactive `<MermaidDiagram />` sequence and architecture graphs in real time.

### 📚 Dedicated Technical Documentation
* 🏗️ **[Architecture Specification](./agent/docs/ARCHITECTURE.md)**: Multi-Agent ADK orchestration, FastMCP SSE transport, and Graph RAG traversal.
* 🛡️ **[Guardrails & Safety Framework](./agent/docs/GUARDRAILS.md)**: Dynamic Domain Envelope, OWASP mitigation, and Zero-Hallucination policy.
* 🧪 **[Evaluation & Testing Guide](./agent/docs/EVALUATION_GUIDE.md)**: Running the 6 evaluation suites, test metrics, and CLI commands.
* 🔌 **[API & Schema Reference](./agent/docs/API_REFERENCE.md)**: FastAPI endpoints, payload schemas, and SSE streaming formats.

---

## 3. Core Engineering Projects & Verified Metrics

### 1. [Automated Regulatory Robustness & Policy Red-Teaming System](https://github.com/AmaanAwan/policy-red-team)
* **Architecture**: Multi-Agent Adversarial Debate loop (*AttackerAgent vs DefenderAgent vs Senior JudgeAgent*) stress-testing municipal bylaws for statutory loopholes.
* **Data Flow**: Statutory PDFs ──► LlamaCloud Agentic OCR ──► HierarchicalNodeParser (2048/512/128 tokens) ──► FAISS Vector DB ──► FastMCP SSE HTTP Bridge (:8090) ──► Google Cloud ADK Multi-Agent Orchestrator.
* **Verified Metric**: **99.27% Token Compression** (73,728 raw debate tokens condensed to ~540 tokens across 3 turns via `TurnSummarizerAgent`) with **100% typed regex AST statutory provenance**.

### 2. [CreatorsFlow — Multi-Platform Analytics & Financial OS](https://www.creatorsflow.ai)
* **Architecture**: Production-grade full-stack SaaS platform unifying performance analytics and financial reconciliation across 6 networks (YouTube, Meta, TikTok, Facebook, Patreon, Shopify).
* **Concurrency Engine**: Async FastAPI gateway with per-user-platform `asyncio.Lock` mutex stores and a 300s TTL pre-expiry buffer to eliminate OAuth refresh race conditions.
* **Verified Metric**: **< 450ms cross-platform API aggregation latency** with SHA256 HMAC cryptographic webhook verification and PostgreSQL optimistic row-locking (`publishing`).

### 3. Fine-Tuned SPECTER2 Proximity Embedder (110M Params)
* **Architecture**: Two-phase contrastive fine-tuning pipeline. Phase 1 executes CPU domain-isolated BM25 Okapi lexical mining denoised via an MS-MARCO MiniLM Cross-Encoder to dodge the False Negative Trap. Phase 2 trains proximity adapters on Colab T4 GPU using PyTorch **Multiple Negatives Ranking Loss (MNRL)** with a 16x32 contrastive batch matrix.
* **Verified Metric**: Elevated dense retrieval **Accuracy@1 from 0.30 to 0.9700** on 10% holdout split with a **65% VRAM footprint reduction**.

### 4. ResMind — AI Literature Discovery & Meeting Intelligence
* **Architecture**: Headless MeetingBaas bots capturing meeting audio for Gladia Whisper-Zero ASR transcription. Employs a **Dual Vector Space Architecture**: Nomic-embed-text (8192-token context) for conversational RAG vs fine-tuned SPECTER2 (768-dim) for academic paper space.
* **Search Engine**: 7-query LLM fan-out across Semantic Scholar (S2AG), re-ranked via **Reciprocal Rank Fusion (RRF, K=60)** with automated LaTeX/Overleaf export.

### 5. Network Intrusion Detection System (ANN)
* **Architecture**: Deep feed-forward Artificial Neural Network built on TensorFlow/Keras analyzing NSL-KDD packet headers. Applied Synthetic Minority Over-sampling Technique (**SMOTE**) to balance rare attack vectors (DoR, Probe, R2L, U2R).
* **Verified Metric**: **99.65% classification accuracy** on unseen network traffic.

---

## 4. Technical Skill Matrix

```
┌─────────────────────────┬─────────────────────────────────────────────────────────────┐
│ Category                │ Technologies & Frameworks                                   │
├─────────────────────────┼─────────────────────────────────────────────────────────────┤
│ Core AI & LLM Systems   │ Google ADK, GenAI SDK, FastMCP, Graph RAG, Guardrails Engine│
│ Deep Learning & ML      │ PyTorch, TensorFlow/Keras, Hugging Face, SPECTER2, MNRL    │
│ Backend & Concurrency   │ Python, FastAPI, asyncio.Lock, Pydantic, APScheduler, Node  │
│ Database & Vector DB    │ PostgreSQL, Supabase, Pgvector, FAISS, AutoMergingRetriever │
│ Frontend UI & Web       │ React 19, TypeScript, Vite, Tailwind CSS v4, Marked, Mermaid│
│ DevOps & Cloud          │ Docker, Google Cloud Platform, Vertex AI, Vercel Serverless │
└─────────────────────────┴─────────────────────────────────────────────────────────────┘
```

---

## 5. Verified Certifications & Leadership

* **Develop Agents with Agent Development Kit (ADK)** — *Google Cloud (Jun 2026)*
* **Generative AI Explorer: Vertex AI** — *Google Cloud (Feb 2025)*
* **AI Security and Risk Management** — *DataCamp (Jan 2025)*
* **Microsoft Certified: Azure AI Fundamentals (AI-900)** — *Microsoft (May 2024)*
* **Machine Learning Specialization** — *Stanford Online / DeepLearning.AI (Feb 2024)*
* **GDG Campus Director (2023–2026)** — Directed 50 team members delivering nationwide AI workshops and hosted the *"For the Love of AI"* event series.

---

## 6. Local Development & Evaluation Suite

### Prerequisites
- Node.js `v18+` & `npm`
- Python `3.11+` & `pip`
- Gemini API Key ([Google AI Studio](https://aistudio.google.com/))

### Installation & Run

```bash
# 1. Clone repository
git clone https://github.com/AmaanAwan/portfolio_website.git
cd portfolio_website

# 2. Install frontend and backend dependencies
npm install
pip install -r requirements.txt

# 3. Configure environment variables
cp .env.example .env
# Set GEMINI_API_KEY in .env

# 4. Start local development server
npm run dev

# 5. Run the 6 Comprehensive Agent Evaluation Suites
python agent/test_runner.py

# 6. Run with Concurrency Stress Testing
python agent/evaluation/run_all_evals.py --stress
```

For full empirical evaluation reports and KPI telemetry, see **[`agent/docs/EVALUATION_RESULTS.md`](./agent/docs/EVALUATION_RESULTS.md)** and **[`agent_test_report.json`](./agent_test_report.json)**.

