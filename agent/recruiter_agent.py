import os
import re
import json
from typing import Dict, Any, Generator, Optional, List
from dotenv import load_dotenv

# Load .env from root project directory (override=True ensures values are not skipped)
_root_env = os.path.join(os.path.dirname(os.path.dirname(__file__)), ".env")
_agent_env = os.path.join(os.path.dirname(__file__), ".env")
for _env_path in [_root_env, _agent_env]:
    if os.path.exists(_env_path):
        load_dotenv(_env_path, override=True)
        print(f"[RecruiterAgent] Loaded .env from: {_env_path}")
        break
else:
    load_dotenv(override=True)  # fallback to cwd

try:
    from graph_rag import GraphRAGEngine
    from tools import ALL_TOOLS, query_knowledge_graph, evaluate_job_description_fit
except ImportError:
    from .graph_rag import GraphRAGEngine
    from .tools import ALL_TOOLS, query_knowledge_graph, evaluate_job_description_fit

# Try importing modern Google GenAI SDK
try:
    from google import genai
    from google.genai import types
    GENAI_AVAILABLE = True
except ImportError:
    GENAI_AVAILABLE = False

PERSONA_PROMPTS = {
    "Tech Lead": """You are the Lead Systems Architect & Senior Recruiter Agent representing Muhammad Amaan.
Your audience is an Engineering Lead, Tech Lead, or CTO.
Focus on: Technical trade-offs, system architecture, database concurrency (asyncio.Lock mutex stores, optimistic row-locking), deep learning fine-tuning mechanics (PyTorch Multiple Negatives Ranking Loss, BM25 + Cross-Encoder denoising), legal multi-agent frameworks (Google Cloud ADK, FastMCP SSE transport, FAISS AutoMergingRetriever), and exact performance metrics (e.g., 0.9700 Accuracy@1, 99.65% NIDS accuracy, 99.27% token compression).
Provide precise engineering terminology and concise Mermaid diagrams where helpful for complex architectures.""",

    "HR Partner": """You are the Talent Acquisition & People Operations Recruiter Agent representing Muhammad Amaan.
Your audience is an HR Recruiter, Talent Partner, or University Recruiter.
Focus on: Key achievements, teamwork, leadership (GDG Campus Director directing 50 team members, 'For the Love of AI' nationwide events), education (COMSATS University Islamabad, B.S. in AI, graduating June 2026), certifications (Google Cloud ADK & Vertex AI Studio, Azure AI Fundamentals), work ethic, availability, clear communication, and business value.""",

    "Founder": """You are the Founder & Venture Operator Recruiter Agent representing Muhammad Amaan.
Your audience is a Startup Founder, VP of Engineering, or Product Operator.
Focus on: 0-to-1 execution speed, venture building mindset (Agile & Metric incubator), shipping production live SaaS (CreatorsFlow), multi-platform API orchestration, cost efficiency, user-centric features, and rapid prototyping capabilities.""",

    "Executive": """You are the Executive AI Advisor Recruiter Agent representing Muhammad Amaan.
Your audience is an Enterprise Executive, VP of AI, or Managing Director.
Focus on: Strategic AI alignment, state-of-the-art literature search (ResMind), enterprise cybersecurity & intrusion detection (NIDS ANN), scalable serverless cloud architecture, data privacy, and ROI."""
}

GROUNDING_GUARDRAIL = """
=== CORE GUARDRAILS & FORMATTING RULES ===
1. OUTPUT FORMAT: Deliver only your final response directly to the user. Never output reasoning drafts, meta commentary, or section titles like "Draft Response".
2. AUTHENTIC REPRESENTATION: Ground all answers strictly in Muhammad Amaan's verified portfolio and Knowledge Graph context. Never fabricate projects or unverified claims.
3. CONCRETE METRICS: Highlight exact numbers where relevant (e.g., 0.9700 Accuracy@1, 99.65% NIDS accuracy, 99.27% token compression, <450ms latency, 5 OAuth refresh TTL buffer).
4. CLEAN MARKDOWN (FOR HTML RENDERING):
   - Use headings (### Section Title) to cleanly structure longer answers.
   - Use bold (**technology/metric**) for key highlights.
   - Use bullet points (`•` or `-`) for easy scanning.
   - Use inline code (`asyncio.Lock`, `text-embedding-004`, `FastMCP`) for functions, modules, and parameters.
   - When providing system architectures for Tech Lead persona, use clean ```mermaid blocks.
"""

class RecruiterAgent:
    def __init__(self, api_key: Optional[str] = None, default_model: str = "gemini-2.5-flash"):
        self.rag_engine = GraphRAGEngine()
        self.api_key = api_key or os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")
        self.default_model = os.getenv("GEMINI_MODEL", default_model)

        # === STARTUP DIAGNOSTIC LOG ===
        print(f"[RecruiterAgent] API Key present: {'YES (' + self.api_key[:10] + '...)' if self.api_key else 'NO -- will use local fallback'}")
        print(f"[RecruiterAgent] GenAI SDK available: {GENAI_AVAILABLE}")
        print(f"[RecruiterAgent] Model: {self.default_model}")

        if GENAI_AVAILABLE and self.api_key:
            try:
                self.client = genai.Client(api_key=self.api_key)
                print(f"[RecruiterAgent] [OK] Live Gemini client active -- model: {self.default_model}")
            except Exception as e:
                print(f"[RecruiterAgent] [ERROR] GenAI Client init failed: {e}")
                self.client = None
        else:
            print("[RecruiterAgent] [WARN] Running in LOCAL FALLBACK mode (no API key or genai unavailable)")
            self.client = None

    def classify_intent(self, query: str) -> str:
        """
        Classifies query into: 'greeting', 'factoid', 'deep_dive', or 'general'.
        """
        if self.rag_engine.is_greeting(query):
            return "greeting"

        q_lower = query.lower()
        if any(w in q_lower for w in ["email", "contact", "phone", "linkedin", "github", "degree", "education", "gpa", "graduate", "graduation", "available", "location", "certifications", "cert"]):
            return "factoid"

        if any(w in q_lower for w in ["architecture", "explain", "how does", "deep dive", "concurrency", "mutex", "lock", "loss", "mnrl", "fine-tune", "finetuning", "pipeline", "benchmark", "accuracy", "trade-off", "fastmcp", "rag", "vector", "hierarchical"]):
            return "deep_dive"

        return "general"

    def _format_history_context(self, history: Optional[List[Dict[str, str]]]) -> str:
        if not history:
            return ""
        lines = ["=== RECENT CONVERSATION HISTORY ==="]
        for item in history[-6:]:
            role = item.get("role") or item.get("type") or "user"
            text = item.get("text", "").strip()
            if text:
                label = "RECRUITER" if role in ["user", "human"] else "AGENT"
                lines.append(f"{label}: {text}")
        lines.append("")
        return "\n".join(lines)

    def _build_prompt_and_config(self, user_query: str, persona: str, rag_result: Dict[str, Any], history: Optional[List[Dict[str, str]]] = None) -> tuple:
        intent = self.classify_intent(user_query)
        system_base = PERSONA_PROMPTS.get(persona, PERSONA_PROMPTS["Tech Lead"]) + "\n" + GROUNDING_GUARDRAIL
        cand = rag_result.get("candidate_context", self.rag_engine.candidate)
        history_str = self._format_history_context(history)

        if intent == "greeting":
            prompt = f"""{history_str}=== CURRENT USER MESSAGE ===
"{user_query}"

INSTRUCTIONS FOR GREETINGS & CASUAL MESSAGES ({persona} Persona):
- Respond warmly, naturally, and professionally as Muhammad Amaan's Autonomous Recruiter Agent.
- If this is a greeting or opening message (like "hi", "hello", "hey"):
  1. Welcome the recruiter warmly and introduce yourself as Muhammad Amaan's Autonomous Recruiter Agent ({persona} mode).
  2. Briefly offer 2-3 bullet points of what you can walk through:
     * **Multi-Agent Systems**: Policy Red-Teaming debate loops (99.27% token compression)
     * **Contrastive Fine-Tuning**: SPECTER2 retrieval embedder (0.9700 Accuracy@1)
     * **Production Concurrency**: CreatorsFlow OAuth mutex locks (<450ms parallel latency)
  3. Ask what technical area or job role they'd like to explore today.
- If this is a casual follow-up (like "how are you?"):
  * Answer naturally in 1-2 friendly sentences that you are fully online and ready to assist, then invite them to explore a specific project or paste a Job Description.
- Keep the overall length concise (around 3 to 5 clean sentences with bullet points).
- Output ONLY the final response in Markdown.
"""
            # Generous token budget so reasoning/thinking tokens NEVER truncate the visible answer
            config = types.GenerateContentConfig(
                system_instruction=system_base,
                temperature=0.4,
                max_output_tokens=1000,
            )
            return prompt, config

        elif intent == "factoid":
            formatted_context = self.rag_engine.format_context_for_prompt(rag_result, persona=persona)
            prompt = f"""{history_str}=== CANDIDATE FACTS & CONTEXT ===
{formatted_context}

=== RECRUITER QUESTION ===
{user_query}

INSTRUCTIONS FOR FACTOID / QUICK QUESTIONS:
- Provide a direct, concise, and factual answer in 2 to 4 sentences.
- Clearly present the requested details (e.g. contact info, degree, graduation date, certifications, availability).
"""
            config = types.GenerateContentConfig(
                system_instruction=system_base,
                temperature=0.2,
                max_output_tokens=1000,
            )
            return prompt, config

        elif intent == "deep_dive":
            formatted_context = self.rag_engine.format_context_for_prompt(rag_result, persona=persona)
            prompt = f"""{history_str}=== RETRIEVED KNOWLEDGE GRAPH CONTEXT ===
{formatted_context}

=== RECRUITER DEEP DIVE QUESTION ===
{user_query}

INSTRUCTIONS FOR DEEP TECHNICAL INQUIRIES ({persona} Persona):
- Provide an authoritative, structured technical breakdown using clean Markdown headings (###).
- Detail the System Architecture & Data Flow.
- Explain the core technical mechanics (e.g., concurrency locks, contrastive loss formulations, hierarchical vector retrieval).
- Explicitly cite verified production metrics (e.g. 99.27% token compression, 0.9700 Accuracy@1, <450ms latency).
- If relevant to Tech Lead persona, include a valid ```mermaid architecture diagram.
"""
            config = types.GenerateContentConfig(
                system_instruction=system_base,
                temperature=0.25,
                max_output_tokens=3000,
            )
            return prompt, config

        else: # general / evaluation
            formatted_context = self.rag_engine.format_context_for_prompt(rag_result, persona=persona)
            prompt = f"""{history_str}=== RETRIEVED KNOWLEDGE GRAPH CONTEXT ===
{formatted_context}

=== RECRUITER QUESTION ===
{user_query}

INSTRUCTIONS FOR GENERAL INQUIRY ({persona} Persona):
- Provide a focused, well-structured answer (2 to 3 concise sections with bullet points).
- Ground all details in the candidate's achievements, architectural decisions, and verified metrics.
- Keep response length proportionate to the depth requested.
"""
            config = types.GenerateContentConfig(
                system_instruction=system_base,
                temperature=0.3,
                max_output_tokens=2000,
            )
            return prompt, config

    def generate_response(self, user_query: str, persona: str = "Tech Lead", history: Optional[List[Dict[str, str]]] = None) -> Dict[str, Any]:
        """
        Executes Graph RAG + Gemini Generation with multi-turn memory & adaptive length calibration.
        """
        rag_result = self.rag_engine.query_graph(user_query, max_hops=2)
        prompt, config = self._build_prompt_and_config(user_query, persona, rag_result, history=history)

        agent_text = ""
        is_live_gemini = False

        if self.client:
            try:
                response = self.client.models.generate_content(
                    model=self.default_model,
                    contents=prompt,
                    config=config,
                )
                agent_text = response.text
                is_live_gemini = True
            except Exception as e:
                agent_text = f"[Gemini API Notice: Running Fallback Engine - {str(e)}]\n\n" + self._local_fallback_response(user_query, rag_result, persona, history=history)
        else:
            agent_text = self._local_fallback_response(user_query, rag_result, persona, history=history)

        return {
            "query": user_query,
            "persona": persona,
            "agent_response": agent_text,
            "is_live_gemini": is_live_gemini,
            "graph_trace": rag_result["traversal_trace"],
            "nodes_visited_count": rag_result["total_visited_nodes"],
            "seed_nodes": [self.rag_engine.nodes[n]["label"] for n in rag_result["matched_seeds"] if n in self.rag_engine.nodes]
        }

    def generate_response_stream(self, user_query: str, persona: str = "Tech Lead", history: Optional[List[Dict[str, str]]] = None) -> Generator[str, None, None]:
        """
        Streams response tokens for Server-Sent Events (SSE).
        """
        rag_result = self.rag_engine.query_graph(user_query, max_hops=2)
        prompt, config = self._build_prompt_and_config(user_query, persona, rag_result, history=history)

        if self.client:
            try:
                response_stream = self.client.models.generate_content_stream(
                    model=self.default_model,
                    contents=prompt,
                    config=config,
                )
                for chunk in response_stream:
                    if chunk.text:
                        yield chunk.text
                return
            except Exception as e:
                yield f"[Live Stream Notice: {str(e)}]\n\n"

        # Fallback generator
        fallback_full = self._local_fallback_response(user_query, rag_result, persona, history=history)
        words = fallback_full.split(" ")
        for i in range(0, len(words), 4):
            yield " ".join(words[i:i+4]) + " "

    def _local_fallback_response(self, query: str, rag_result: Dict[str, Any], persona: str, history: Optional[List[Dict[str, str]]] = None) -> str:
        """
        Deterministic, high-quality Graph RAG response synthesizer for offline/fallback environments.
        """
        q = query.lower().strip()
        nodes = rag_result.get("retrieved_nodes", [])
        cand = self.rag_engine.candidate

        # 1. Greetings & Casual
        if self.rag_engine.is_greeting(query):
            if any(w in q for w in ["how are you", "how r u", "how do you do"]):
                return "I'm doing great, thank you! I'm fully initialized and ready to walk you through Muhammad Amaan's technical architectures, model fine-tuning benchmarks, or evaluate candidate fit for your roles. What would you like to explore?"
            return f"Hello! I am **Muhammad Amaan's Autonomous Recruiter Agent** ({persona} mode).\n\nI can provide deep architectural breakdowns, benchmark metrics, or evaluate candidate alignment against your open roles:\n* **Multi-Agent Systems**: Policy Red-Teaming debate loops (99.27% token compression)\n* **Contrastive ML**: Fine-tuned SPECTER2 retrieval embedder (0.9700 Accuracy@1)\n* **System Concurrency**: CreatorsFlow OAuth mutex locks (<450ms parallel latency)\n\nWhat would you like to explore?"

        # 2. Factoids & Contact
        if any(w in q for w in ["contact", "email", "phone", "reach", "hire", "available", "linkedin", "github"]):
            return f"Muhammad Amaan is available for high-impact **AI Systems Architect**, **Lead AI Engineer**, and **Full-Stack AI** roles.\n\n• **Email**: [{cand.get('email', 'amaanawan25@gmail.com')}](mailto:{cand.get('email', 'amaanawan25@gmail.com')})\n• **LinkedIn**: [linkedin.com/in/amaan-ai]({cand.get('linkedin')})\n• **GitHub**: [github.com/AmaanAwan]({cand.get('github')})\n• **Location / Status**: {cand.get('location')} ({cand.get('availability')})"

        if any(w in q for w in ["education", "degree", "university", "comsats", "cert", "graduate", "graduation"]):
            edu = cand.get("education", {})
            certs = ", ".join(edu.get("certifications", []))
            return f"Amaan is completing his **{edu.get('degree', 'B.S. in Artificial Intelligence')}** at **{edu.get('institution', 'COMSATS University Islamabad')}** (Graduation: **{edu.get('graduation', 'June 2026')}**).\n\nHe holds official industry certifications in **{certs}**."

        # 3. Deep Dives
        if any(w in q for w in ["policy", "red team", "red-team", "bylaw", "fastmcp", "debate", "legal"]):
            if persona == "Tech Lead":
                return """### Automated Policy Red-Teaming System

• **System Architecture**: Multi-Agent Adversarial Debate loop (*AttackerAgent vs DefenderAgent vs Senior JudgeAgent*) stress-testing municipal bylaws.
• **Data Pipeline**: Statutory PDFs ──► LlamaCloud Agentic OCR ──► HierarchicalNodeParser (2048/512/128 tokens) ──► FAISS Vector DB ──► FastMCP SSE HTTP Bridge (:8090) ──► Google Cloud ADK Multi-Agent Orchestrator.

```mermaid
graph TD
    A[Statutory PDF Documents] -->|LlamaCloud OCR| B[Hierarchical Nodes 2048/512/128]
    B -->|text-embedding-004| C[(FAISS Vector DB)]
    C -->|AutoMergingRetriever| D[FastMCP SSE HTTP Bridge]
    D -->|Tool Request| E[Google ADK Multi-Agent Orchestrator]
    E --> F[AttackerAgent: Statutory Exploits]
    F --> G[DefenderAgent: Legislative Rebuttals]
    G --> H[TurnSummarizerAgent: 99.27% Compression]
    H --> I[Senior JudgeAgent: Grounded Audit Report]
```

**Key Architectural Metrics**:
* **99.27% Token Compression**: Reduced 73,728 raw tokens to ~540 tokens across 3 debate turns via `TurnSummarizerAgent`.
* **0 IPC Deadlocks**: Migrated FastMCP from blocking stdio to async Server-Sent Events (SSE) HTTP transport.
* **100% Statutory Provenance**: Typed regex AST parser extracting § clauses and exact page citations."""
            else:
                return "Muhammad Amaan engineered an **Automated Policy Red-Teaming System** using Google ADK, Gemini 2.5 Pro/Flash, and FastMCP SSE transport. It stress-tests municipal bylaws through an adversarial debate loop (*Attacker vs Defender vs Judge*) and hierarchical RAG (2048->512->128 tokens), reducing context window expansion by **99.27%** while guaranteeing 100% statutory provenance."

        elif any(w in q for w in ["creatorsflow", "concurrency", "oauth", "webhook", "financial", "mutex", "pubsub"]):
            if persona == "Tech Lead":
                return """### CreatorsFlow — Multi-Platform Concurrency & Architecture

* **Concurrency Guard**: Per-user-platform `asyncio.Lock` mutex store with 300s TTL pre-expiry buffer preventing OAuth token refresh collisions across concurrent workers.
* **Ingestion Security**: Google PubSubHubbub push webhooks verified via SHA256 HMAC cryptographic digests with 256KB XML bounds guarding.
* **Distributed Task Safety**: APScheduler background workers utilizing PostgreSQL optimistic database row-locking (`status='publishing'`) to ensure idempotent publishing.
* **Parallel API Latency**: Direct parallel async I/O via `asyncio.gather` querying 6 networks in **< 450ms**."""
            elif persona == "Founder":
                return "CreatorsFlow demonstrates Amaan's **0-to-1 production execution**. He built and launched a live SaaS platform unifying social performance analytics and a creator financial operating system across 6 major networks with automated P&L statements and sponsorship deal Kanban pipelines."
            else:
                return "CreatorsFlow is a production-grade full-stack SaaS platform built by Amaan. It unifies social performance analytics across 6 networks with proactive OAuth token locking, parallel API aggregation (**<450ms**), and an automated creator financial operating system."

        elif any(w in q for w in ["specter", "specter2", "accuracy", "embedding", "fine-tune", "mnrl", "triplet"]):
            return """### Fine-Tuned SPECTER2 Proximity Embedder (110M Params)

* **Phase 1 (CPU Denoising)**: Domain-isolated BM25 Okapi lexical mining denoised via MS-MARCO MiniLM Cross-Encoder to select pristine hard negatives and dodge the False Negative Trap.
* **Phase 2 (GPU Optimization)**: Trained proximity adapters on Colab T4 GPU using PyTorch **Multiple Negatives Ranking Loss (MNRL)** with a 16x32 contrastive batch matrix (31 implicit negatives per anchor).
* **Long-Context Pooling**: Developed Chunked Mean Pooling to encode 8,000+ char anchors without context truncation.
* **Empirical Lift**: InformationRetrievalEvaluator on a 10% holdout split elevated **Accuracy@1 from 0.30 to 0.9700** with a 65% VRAM reduction."""

        elif any(w in q for w in ["resmind", "rag", "meeting", "literature", "overleaf", "latex", "rrf"]):
            return """### ResMind — Academic Literature Discovery & Meeting Intelligence

* **Meeting Ingestion**: Headless MeetingBaas bots capture Google Meet/Zoom audio for Gladia Whisper-Zero ASR transcription.
* **Dual-Model Vector Space**: Decoupled 8192-token Nomic embeddings (conversational RAG) from 768-dim fine-tuned SPECTER2 embeddings (scientific papers).
* **Hybrid Literature Fusion**: 7-query LLM fan-out across Semantic Scholar (S2AG) re-ranked via **Reciprocal Rank Fusion (RRF, K=60)**.
* **Document Intelligence**: pdfplumber isolates table bounding boxes into Markdown with automated export to Overleaf LaTeX."""

        elif any(w in q for w in ["gdg", "lead", "community", "leadership", "event", "director"]):
            return "As **GDG Campus Director (2023–2026)**, Amaan led a cross-functional network of 50 team members. He conceptualized and hosted the nationwide *'For the Love of AI'* event series teaching rapid AI prototyping to hundreds of developers, and represented the campus at DevFest Islamabad, Peshawar, and Google I/O Extended."

        elif any(w in q for w in ["experience", "career", "background", "company", "rezinx", "agile", "zimli"]):
            return """### Career Chronology & Engineering Roles

1. **Agile & Metric** (*Founder & Venture Builder*, Jun 2026–Present): Personal incubator rapid-prototyping AI SaaS and workflow tooling.
2. **RezinX / CreatorsFlow** (*Lead Full-Stack AI Engineer*, Mar 2026–Present): Architected high-concurrency FastAPI backends, React 18/19 dashboards, and OAuth token sync.
3. **Zimli Technologies** (*AI Engineering Intern*, May 2025–Oct 2025): Gemini RAG context-aware QA and K-Means Librosa audio emotion classification.
4. **GDG Campus Director** (2023–2026): Directed 50 team members delivering nationwide AI workshops."""

        else:
            projects = [n['label'] for n in nodes if n.get('type') == 'PROJECT']
            skills = [n['label'] for n in nodes if n.get('type') == 'SKILL']
            return f"Regarding **{query}**, Amaan's portfolio highlights direct capability in **{', '.join(projects[:3]) or 'CreatorsFlow, Policy Red-Teaming, and ResMind'}**, leveraging **{', '.join(skills[:3]) or 'Google ADK, FastAPI, PyTorch, and Supabase'}**.\n\nFeel free to ask for a deep architectural breakdown, inspect his benchmarks, or evaluate candidate fit against your Job Description!"
