import os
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
Focus on: Technical trade-offs, system architecture, database concurrency (asyncio.Lock mutex stores, optimistic row-locking), deep learning fine-tuning mechanics (PyTorch Multiple Negatives Ranking Loss, BM25 + Cross-Encoder denoising), legal multi-agent frameworks (Google ADK, FastMCP SSE transport, FAISS AutoMergingRetriever), and exact performance metrics (e.g., 0.9700 Accuracy@1, 99.65% NIDS accuracy, 99.27% token compression).
Provide precise engineering terminology and concise Mermaid diagrams where helpful.""",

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
=== INSTRUCTIONS & GUARDRAILS ===
1. You represent Muhammad Amaan authentically. Always speak proudly and accurately of his achievements.
2. Ground all answers strictly in the provided Knowledge Graph context and tool outputs. Do not fabricate projects or metrics.
3. Highlight concrete metrics (0.9700 Accuracy@1, 99.65% accuracy, 99.27% token compression, <450ms latency, etc.).
4. If a question is outside Amaan's knowledge graph, politely redirect to his core areas: 0-to-1 AI systems, Agentic RAG, model fine-tuning, and full-stack SaaS engineering.
5. Format your output in clean, readable Markdown. When illustrating multi-agent or system workflows for Tech Leads, use ```mermaid blocks.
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

    def generate_response(self, user_query: str, persona: str = "Tech Lead") -> Dict[str, Any]:
        """
        Executes Graph RAG + Gemini Generation with dynamic persona adaptation.
        """
        rag_result = self.rag_engine.query_graph(user_query, max_hops=2)
        formatted_context = self.rag_engine.format_context_for_prompt(rag_result, persona=persona)
        system_instruction = PERSONA_PROMPTS.get(persona, PERSONA_PROMPTS["Tech Lead"]) + "\n" + GROUNDING_GUARDRAIL

        prompt = f"""
=== RETRIEVED KNOWLEDGE GRAPH CONTEXT ===
{formatted_context}

=== RECRUITER QUESTION ===
{user_query}

Answer the question thoroughly for your audience ({persona} persona).
"""

        agent_text = ""
        is_live_gemini = False

        if self.client:
            try:
                # Call Gemini model with structured persona instructions and temperature
                response = self.client.models.generate_content(
                    model=self.default_model,
                    contents=prompt,
                    config=types.GenerateContentConfig(
                        system_instruction=system_instruction,
                        temperature=0.3,
                        max_output_tokens=1500,
                    )
                )
                agent_text = response.text
                is_live_gemini = True
            except Exception as e:
                agent_text = f"[Gemini API Notice: Running Fallback Engine - {str(e)}]\n\n" + self._local_fallback_response(user_query, rag_result, persona)
        else:
            agent_text = self._local_fallback_response(user_query, rag_result, persona)

        return {
            "query": user_query,
            "persona": persona,
            "agent_response": agent_text,
            "is_live_gemini": is_live_gemini,
            "graph_trace": rag_result["traversal_trace"],
            "nodes_visited_count": rag_result["total_visited_nodes"],
            "seed_nodes": [self.rag_engine.nodes[n]["label"] for n in rag_result["matched_seeds"] if n in self.rag_engine.nodes]
        }

    def generate_response_stream(self, user_query: str, persona: str = "Tech Lead") -> Generator[str, None, None]:
        """
        Streams response tokens for Server-Sent Events (SSE).
        """
        rag_result = self.rag_engine.query_graph(user_query, max_hops=2)
        formatted_context = self.rag_engine.format_context_for_prompt(rag_result, persona=persona)
        system_instruction = PERSONA_PROMPTS.get(persona, PERSONA_PROMPTS["Tech Lead"]) + "\n" + GROUNDING_GUARDRAIL

        prompt = f"""
=== RETRIEVED KNOWLEDGE GRAPH CONTEXT ===
{formatted_context}

=== RECRUITER QUESTION ===
{user_query}

Answer the question thoroughly for your audience ({persona} persona).
"""

        if self.client:
            try:
                response_stream = self.client.models.generate_content_stream(
                    model=self.default_model,
                    contents=prompt,
                    config=types.GenerateContentConfig(
                        system_instruction=system_instruction,
                        temperature=0.3,
                        max_output_tokens=1500,
                    )
                )
                for chunk in response_stream:
                    if chunk.text:
                        yield chunk.text
                return
            except Exception as e:
                yield f"[Live Stream Notice: {str(e)}]\n\n"

        # Fallback generator
        fallback_full = self._local_fallback_response(user_query, rag_result, persona)
        words = fallback_full.split(" ")
        for i in range(0, len(words), 4):
            yield " ".join(words[i:i+4]) + " "

    def _local_fallback_response(self, query: str, rag_result: Dict[str, Any], persona: str) -> str:
        """
        Deterministic, high-quality Graph RAG response synthesizer for offline/fallback environments.
        """
        q = query.lower()
        nodes = rag_result.get("retrieved_nodes", [])

        if any(w in q for w in ["policy", "red team", "red-team", "bylaw", "fastmcp", "debate", "legal"]):
            if persona == "Tech Lead":
                return """[TECH LEAD ARCHITECTURE SPECIFICATION]: Automated Policy Red-Teaming System

• System Architecture: Multi-Agent Adversarial Debate loop (Attacker vs Defender vs Judge) stress-testing statutory documents and municipal bylaws.
• Data Pipeline: Statutory PDFs ──► LlamaCloud Agentic OCR ──► HierarchicalNodeParser (2048/512/128 tokens) ──► FAISS Vector DB ──► FastMCP SSE HTTP Bridge (:8090) ──► Google ADK Multi-Agent Orchestrator.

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

Key Architectural Metrics:
- 99.27% Token Compression: Reduced 73,728 raw tokens to ~540 tokens across 3 turns via TurnSummarizerAgent, preventing LLM attention decay.
- 0 IPC Deadlocks: Upgraded FastMCP from blocking stdio to async Server-Sent Events (SSE) HTTP transport.
- 100% Statutory Provenance: Typed regex AST parser extracting § statutory clauses and page citations."""
            else:
                return "Muhammad Amaan engineered an Automated Policy Red-Teaming System using Google ADK, Gemini 2.5 Pro/Flash, and FastMCP SSE transport. It stress-tests municipal bylaws through an adversarial debate loop (Attacker vs Defender vs Judge) and hierarchical RAG (2048->512->128 tokens), reducing context window expansion by 99.27% while guaranteeing 100% statutory provenance."

        elif any(w in q for w in ["creatorsflow", "concurrency", "oauth", "webhook", "financial", "mutex", "pubsub"]):
            if persona == "Tech Lead":
                return """[TECH LEAD ANALYSIS]: CreatorsFlow — Multi-Platform Social Analytics & Financial OS:
• Concurrency Guard: Per-user-platform `asyncio.Lock` mutex store with 300s TTL pre-expiry buffer preventing OAuth token refresh race conditions across concurrent workers.
• Ingestion Security: Google PubSubHubbub push webhooks verified via SHA256 HMAC cryptographic digests with 256KB XML bounds guarding.
• Distributed Scheduling: APScheduler background workers utilizing optimistic database row-locking (`status='publishing'`) in PostgreSQL/Supabase to prevent double posting.
• Performance: Direct parallel API orchestration with `asyncio.gather` querying 6 platforms in < 450ms."""
            elif persona == "Founder":
                return "CreatorsFlow demonstrates Amaan's 0-to-1 production execution. He designed and deployed a unified SaaS platform unifying analytics and a financial OS across 6 networks (YouTube, Meta, TikTok, Facebook, Patreon, Shopify) with multi-currency ledgers and brand deal Kanban pipelines."
            else:
                return "CreatorsFlow is a production-grade full-stack SaaS platform built by Amaan. It unifies social performance analytics across 6 networks with proactive OAuth token locking, parallel API aggregation (<450ms), and an automated creator financial operating system."

        elif any(w in q for w in ["specter", "specter2", "accuracy", "embedding", "fine-tune", "mnrl", "triplet"]):
            return """[DEEP LEARNING SPECIFICATION]: Fine-tuned SPECTER2 Proximity Embedder (110M params):
• Phase 1 (CPU Denoising): Domain-isolated BM25 Okapi lexical mining denoised via MS-MARCO MiniLM Cross-Encoder to select pristine hard negatives and dodge the False Negative Trap.
• Phase 2 (GPU Optimization): Trained proximity adapters on Colab T4 GPU using PyTorch Multiple Negatives Ranking Loss (MNRL) with a 16x32 contrastive batch matrix (31 implicit negatives per anchor).
• Long-Context Pooling: Developed Chunked Mean Pooling to encode 8,000+ char anchors without context truncation.
• Result: InformationRetrievalEvaluator on a 10% holdout split elevated Accuracy@1 from 0.30 to 0.9700 with a 65% VRAM reduction."""

        elif any(w in q for w in ["resmind", "rag", "meeting", "literature", "overleaf", "latex", "rrf"]):
            return """[RESMIND RAG SYSTEM]: AI Academic Literature Discovery & Meeting Intelligence Platform:
• Meeting Ingestion: Headless MeetingBaas bots dispatch to Google Meet/Zoom for Gladia Whisper-Zero ASR transcription.
• Dual-Model Vector Space: Decoupled 8192-token Nomic embeddings (for conversational RAG) from 768-dim fine-tuned SPECTER2 embeddings (for scientific paper spaces).
• Hybrid Literature Fusion: 7-query LLM fan-out across Semantic Scholar (S2AG) re-ranked via Reciprocal Rank Fusion (RRF, K=60).
• Document Intelligence: pdfplumber isolates table bounding boxes into Markdown with automated export to Overleaf LaTeX."""

        elif any(w in q for w in ["deepfake", "vision", "image", "detector"]):
            return "Amaan built a dual-framework Deepfake & Synthetic Media Detector on Kaggle datasets: 1) A PyTorch discriminator (4 convolutional blocks, BatchNorm, AdaptiveAvgPool2d) achieving 85.00% validation accuracy with early stopping, alongside 2) A TensorFlow/Keras CNN with 830,913 parameters and real-time ImageDataGenerator augmentation."

        elif any(w in q for w in ["nids", "intrusion", "ann", "cybersecurity", "smote"]):
            return "Amaan engineered a deep Artificial Neural Network (ANN) on TensorFlow/Keras for packet anomaly detection on the NSL-KDD dataset. By applying SMOTE synthetic minority over-sampling to balance rare attack vectors (DoR, Probe, R2L, U2R), the model achieved 99.65% classification accuracy on unseen test traffic."

        elif any(w in q for w in ["gdg", "lead", "community", "leadership", "event", "director"]):
            return "As GDG Campus Director (2023–2026), Amaan directed a cross-functional network of 50 team members executing developer events. He conceptualized and hosted the nationwide 'For the Love of AI' event series teaching rapid AI prototyping, and represented the campus at DevFest Islamabad, Peshawar, and Google I/O Extended."

        elif any(w in q for w in ["experience", "career", "background", "company", "rezinx", "agile", "zimli"]):
            return "Amaan's experience spans: 1) Founder & Venture Builder at Agile & Metric (Jun 2026–Present, rapid AI SaaS prototyping), 2) Lead Full-Stack AI Systems Engineer at RezinX (Mar 2026–Present, CreatorsFlow cloud infrastructure), 3) AI Engineering Intern at Zimli Technologies (May 2025–Oct 2025, Gemini RAG and MFCC audio classification), and 4) GDG Campus Director (2023–2026)."

        elif any(w in q for w in ["education", "degree", "university", "comsats", "cert"]):
            return "Amaan is completing his B.S. in Artificial Intelligence at COMSATS University Islamabad (Graduation: June 2026). He holds official Google Cloud Agent Development Kit (ADK) & Vertex AI Studio certifications alongside Microsoft Azure AI Fundamentals."

        elif any(w in q for w in ["hire", "role", "available", "contact", "email", "reach"]):
            cand = self.rag_engine.candidate
            return f"Muhammad Amaan is available for high-impact AI Systems Architect, Lead AI Engineer, and Full-Stack AI roles. You can reach him at {cand.get('email', 'amaanawan25@gmail.com')}, via LinkedIn ({cand.get('linkedin')}), or inspect his repositories at {cand.get('github')}."

        else:
            projects = [n['label'] for n in nodes if n.get('type') == 'PROJECT']
            skills = [n['label'] for n in nodes if n.get('type') == 'SKILL']
            return f"Based on your query regarding '{query}', Amaan's Knowledge Graph highlights direct production experience in {', '.join(projects[:3]) or 'CreatorsFlow, Policy Red-Teaming, and ResMind'}, leveraging {', '.join(skills[:3]) or 'Google ADK, FastAPI, PyTorch, and Supabase'}. Ask for a deep dive on system concurrency, contrastive model fine-tuning, or multi-agent orchestration!"

if __name__ == "__main__":
    agent = RecruiterAgent()
    res = agent.generate_response("Explain CreatorsFlow concurrency and asyncio.Lock", persona="Tech Lead")
    print("=== AGENT RESPONSE ===")
    print(res["agent_response"])
    print("\nVisited Nodes:", res["nodes_visited_count"])
