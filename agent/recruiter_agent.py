import os
import json
from typing import Dict, Any, Generator
from graph_rag import GraphRAGEngine
import tools

# Try importing google-genai SDK if available
try:
    from google import genai
    from google.genai import types
    GENAI_AVAILABLE = True
except ImportError:
    GENAI_AVAILABLE = False

PERSONA_PROMPTS = {
    "Tech Lead": """You are the Lead Systems Architect & Senior Recruiter Agent representing Muhammad Amaan.
Your audience is an Engineering Lead, Tech Lead, or CTO.
Focus on: Technical trade-offs, system architecture, database concurrency (asyncio.Lock, optimistic row locking), model fine-tuning specifics (PyTorch MNRL, BM25 Cross-Encoder denoising), code robustness, and exact performance metrics (e.g. 0.9700 Accuracy@1, 99.65% NIDS accuracy). Use precise engineering terminology.""",

    "HR Partner": """You are the Talent Acquisition & People Operations Recruiter Agent representing Muhammad Amaan.
Your audience is an HR Recruiter, Talent Partner, or University Recruiter.
Focus on: Key achievements, teamwork, leadership (GDG Campus Director leading 50 members), education (COMSATS BS AI June 2026), work ethic, availability, clear communication, and high-level project impacts.""",

    "Founder": """You are the Founder & Venture Operator Recruiter Agent representing Muhammad Amaan.
Your audience is a Startup Founder, VP of Engineering, or Product Operator.
Focus on: 0-to-1 execution speed, venture building mindset (Agile & Metric incubator), shipping production SaaS (CreatorsFlow), cost efficiency, customer value, and rapid prototyping capabilities.""",

    "Executive": """You are the Executive AI Advisor Recruiter Agent representing Muhammad Amaan.
Your audience is an Enterprise Executive, VP of AI, or Managing Director.
Focus on: Strategic AI alignment, state-of-the-art literature search (ResMind), enterprise security & intrusion detection (NIDS), scalable cloud architecture, and ROI."""
}

class RecruiterAgent:
    def __init__(self, api_key: str = None, default_model: str = "gemini-2.5-flash"):
        self.rag_engine = GraphRAGEngine()
        self.api_key = api_key or os.getenv("GEMINI_API_KEY")
        self.default_model = default_model
        
        if GENAI_AVAILABLE and self.api_key:
            self.client = genai.Client(api_key=self.api_key)
        else:
            self.client = None

    def generate_response(self, user_query: str, persona: str = "Tech Lead") -> Dict[str, Any]:
        """
        Executes Graph RAG + Gemini Generation for a recruiter query.
        """
        # 1. Retrieve Graph RAG Context & Traversal Trace
        rag_result = self.rag_engine.query_graph(user_query, max_hops=2)
        formatted_context = self.rag_engine.format_context_for_prompt(rag_result, persona=persona)
        
        system_instruction = PERSONA_PROMPTS.get(persona, PERSONA_PROMPTS["Tech Lead"])
        
        prompt = f"""
{system_instruction}

=== KNOWLEDGE GRAPH CONTEXT (RETRIEVED FOR QUERY) ===
{formatted_context}

=== RECRUITER QUESTION ===
{user_query}

Answer the recruiter's question thoroughly using ONLY the provided Knowledge Graph context. Adapt your tone according to your persona ({persona}). Highlight concrete metrics, project names, and technical techniques.
"""

        # 2. Call Gemini Model via Google GenAI SDK if key is provided
        if self.client:
            try:
                response = self.client.models.generate_content(
                    model=self.default_model,
                    contents=prompt,
                    config=types.GenerateContentConfig(
                        temperature=0.3,
                        max_output_tokens=1000
                    )
                )
                agent_text = response.text
            except Exception as e:
                agent_text = f"[Gemini API Notice: Running in Local Fallback Engine - {str(e)}]\n\n" + self._local_fallback_response(user_query, rag_result, persona)
        else:
            agent_text = self._local_fallback_response(user_query, rag_result, persona)

        return {
            "query": user_query,
            "persona": persona,
            "agent_response": agent_text,
            "graph_trace": rag_result["traversal_trace"],
            "nodes_visited_count": rag_result["total_visited_nodes"],
            "seed_nodes": [self.rag_engine.nodes[n]["label"] for n in rag_result["matched_seeds"] if n in self.rag_engine.nodes]
        }

    def _local_fallback_response(self, query: str, rag_result: Dict[str, Any], persona: str) -> str:
        nodes = rag_result.get("retrieved_nodes", [])
        q_lower = query.lower()
        
        if "creatorsflow" in q_lower or "concurrency" in q_lower or "webhook" in q_lower:
            return "Amaan engineered CreatorsFlow, a production-grade full-stack platform transforming YouTube uploads into multi-platform social posts. Key engineering highlights include: 1) Eliminating OAuth race conditions via per-user asyncio.Lock mutex stores, 2) Google PubSubHubbub push webhook ingestion verified with SHA256 HMAC digests, and 3) APScheduler background tasks using optimistic database row-locking (`status='publishing'`) to ensure zero duplicate posting across scaling nodes."
        elif "specter" in q_lower or "accuracy" in q_lower or "embedding" in q_lower or "fine-tune" in q_lower:
            return "Amaan fine-tuned AllenAI's 110M SPECTER2 model using PyTorch Multiple Negatives Ranking Loss (MNRL). To avoid false negatives, he built a hybrid BM25 + MS-MARCO Cross-Encoder denoising pipeline for hard-negative mining, and implemented Chunked Mean Pooling for long-context aggregation. Evaluated on a 10% holdout split, retrieval Accuracy@1 jumped from 0.30 to 0.9700."
        elif "resmind" in q_lower or "rag" in q_lower or "literature" in q_lower:
            return "ResMind is an AI Academic Discovery and Meeting Intelligence platform. It dispatches MeetingBaas headless bots for Gladia ASR transcription, extracts tables into Markdown via pdfplumber, and employs a Dual Vector Space Architecture (Nomic 8192 context RAG vs SPECTER2 768-dim academic paper space). It uses 7-query LLM fan-out across Semantic Scholar (S2AG) re-ranked via Reciprocal Rank Fusion (RRF, K=60) and exports directly to Overleaf LaTeX."
        elif "deepfake" in q_lower or "vision" in q_lower or "image" in q_lower:
            return "Amaan built a dual-framework Deepfake & Synthetic Media Detector evaluating Kaggle datasets. It features a PyTorch discriminator achieving 85.00% validation accuracy with early stopping, alongside a 830,913-parameter TensorFlow Keras Sequential model with extensive real-time image augmentation."
        elif "nids" in q_lower or "intrusion" in q_lower or "ann" in q_lower or "cybersecurity" in q_lower:
            return "Amaan designed a deep Artificial Neural Network (ANN) on TensorFlow/Keras for packet anomaly detection on the NSL-KDD dataset. He applied SMOTE over-sampling to resolve severe categorical class imbalances, achieving 99.65% test accuracy."
        elif "role" in q_lower or "hire" in q_lower or "available" in q_lower or "fit" in q_lower:
            return "Muhammad Amaan is available for high-impact AI Engineering, Full-Stack Architecture, and Technical Product roles. He brings proven 0-to-1 execution, custom model fine-tuning (PyTorch/SPECTER2), concurrency-guarded FastAPI backends, and Google Cloud ADK agent building experience."
        else:
            rel_projects = [n['label'] for n in nodes if n.get('type') == 'PROJECT']
            rel_tech = [n['label'] for n in nodes if n.get('type') == 'TECHNOLOGY']
            return f"Regarding your query on '{query}': Amaan's knowledge graph highlights extensive production experience across {', '.join(rel_projects[:3]) or 'CreatorsFlow and ResMind'}, leveraging technologies such as {', '.join(rel_tech[:4]) or 'Python, PyTorch, FastAPI, Supabase, and Google Cloud ADK'}. Ask for a deep dive on any project or trade-off decision!"

if __name__ == "__main__":
    agent = RecruiterAgent()
    res = agent.generate_response("Tell me about CreatorsFlow and asyncio concurrency", persona="Tech Lead")
    print("=== RECRUITER AGENT RESPONSE ===")
    print(res["agent_response"])
    print("\nGraph Trace Visited:", res["graph_trace"])
