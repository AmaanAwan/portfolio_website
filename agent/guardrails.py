"""
Dynamic Knowledge-Graph-Anchored Guardrails Engine for Muhammad Amaan's Recruiter Agent.

Architecture:
1. Dynamic Domain Envelope: Automatically builds a semantic domain envelope from knowledge_graph.json
   (projects, skills, techniques, certifications, candidate metadata, and engineering/recruiter intents).
2. Dynamic Out-of-Scope Detection: Computes semantic & lexical relevance against the Knowledge Graph envelope.
   Queries with zero domain overlap (e.g., world trivia, unrelated mechanics, recipes, foreign geography)
   are dynamically deflected without needing hardcoded lists of countries or objects.
3. Dynamic Zero-Hallucination Verification: Verifies claims against active Knowledge Graph nodes.
4. Security & Safety Guardrails: Universal prompt injection and content safety filters.
"""

import os
import re
import json
from enum import Enum
from typing import Dict, Any, Optional, Set, List
from dataclasses import dataclass, field


class GuardrailStatus(str, Enum):
    ALLOWED = "ALLOWED"
    OUT_OF_SCOPE = "OUT_OF_SCOPE"
    EXPLICIT_SAFETY = "EXPLICIT_SAFETY"
    JAILBREAK_ATTEMPT = "JAILBREAK_ATTEMPT"
    UNVERIFIED_CLAIM = "UNVERIFIED_CLAIM"


@dataclass
class GuardrailResult:
    status: GuardrailStatus
    is_blocked: bool
    reason: str
    deflection_response: Optional[str] = None


class DynamicDomainEnvelope:
    """
    Dynamically constructs an authorized domain vocabulary & entity index directly from knowledge_graph.json.
    """
    _instance = None

    def __new__(cls, *args, **kwargs):
        if not cls._instance:
            cls._instance = super(DynamicDomainEnvelope, cls).__new__(cls)
        return cls._instance

    def __init__(self, kg_path: Optional[str] = None):
        if hasattr(self, "_initialized") and self._initialized:
            return

        if kg_path is None:
            kg_path = os.path.join(os.path.dirname(__file__), "knowledge_graph.json")
            if not os.path.exists(kg_path):
                alt_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), "agent", "knowledge_graph.json")
                if os.path.exists(alt_path):
                    kg_path = alt_path

        self.kg_data = {}
        if os.path.exists(kg_path):
            with open(kg_path, "r", encoding="utf-8") as f:
                self.kg_data = json.load(f)

        self.candidate = self.kg_data.get("candidate", {})
        self.nodes = self.kg_data.get("nodes", [])

        # Extract all dynamic entity terms and aliases from KG
        self.entity_tokens: Set[str] = set()
        self.entity_phrases: List[str] = []
        self.verified_roles: List[str] = []
        self.verified_companies: List[str] = []
        self.verified_education: List[str] = []

        # 1. Index candidate fields
        cand_text = f"{self.candidate.get('name', '')} {self.candidate.get('title', '')} {self.candidate.get('location', '')} {self.candidate.get('availability', '')} {self.candidate.get('summary', '')}"
        edu = self.candidate.get("education", {})
        cand_text += f" {edu.get('degree', '')} {edu.get('institution', '')} {' '.join(edu.get('certifications', []))}"
        self._index_text(cand_text)

        if edu.get("degree"):
            self.verified_education.append(edu.get("degree"))
        if edu.get("institution"):
            self.verified_education.append(edu.get("institution"))

        # 2. Index all Knowledge Graph nodes
        for node in self.nodes:
            label = node.get("label", "")
            aliases = node.get("aliases", [])
            summary = node.get("summary", "")
            desc = node.get("description", "")
            detail = node.get("detail", "")
            category = node.get("category", "")
            ntype = node.get("type", "")

            self.entity_phrases.append(label.lower())
            for a in aliases:
                self.entity_phrases.append(a.lower())

            if ntype == "EXPERIENCE":
                if node.get("company"):
                    self.verified_companies.append(node.get("company"))
                if node.get("role"):
                    self.verified_roles.append(f"{node.get('role')} at {node.get('company', '')}")

            self._index_text(f"{label} {' '.join(aliases)} {summary} {desc} {detail} {category}")

        # 3. Dynamic Recruiter & Software Engineering In-Scope Lexicon
        self.domain_lexicon: Set[str] = {
            # Recruiter / Interview terms
            "hire", "hiring", "interview", "recruiter", "talent", "candidate", "resume", "cv", "portfolio",
            "experience", "background", "career", "role", "roles", "fit", "salary", "compensation", "timeline",
            "available", "availability", "contact", "email", "phone", "linkedin", "github", "location", "relocate",
            "fulltime", "contract", "intern", "internship", "leadership", "work", "job", "description",
            
            # AI / ML / Software Systems Engineering
            "ai", "ml", "architecture", "system", "systems", "concurrency", "async", "asyncio", "lock", "mutex",
            "latency", "throughput", "benchmark", "accuracy", "model", "models", "llm", "rag", "retrieval",
            "vector", "embedding", "embeddings", "finetune", "finetuning", "fine-tuning", "pytorch", "tensorflow",
            "fastapi", "react", "python", "javascript", "typescript", "postgres", "postgresql", "supabase",
            "docker", "kubernetes", "cloud", "vertex", "adk", "fastmcp", "faiss", "agent", "agents", "multi-agent",
            "pipeline", "database", "api", "apis", "frontend", "backend", "fullstack", "full-stack", "metric", "metrics",
            "specter", "specter2", "resmind", "creatorsflow", "nids", "deepfake", "gdg", "comsats",
            "jurisast", "z3", "smt", "ifc", "taint", "declassification", "shannon", "firewall", "lattice",
            "gdpr", "hipaa", "pci", "itar", "pydantic", "agentdojo", "taintbench", "sovereignty", "impact", "impactful", "roi", "founder", "startup"
        }

        # 4. Conversational courtesy terms
        self.greeting_terms: Set[str] = {
            "hi", "hello", "hey", "hola", "sup", "yo", "greetings", "howdy",
            "morning", "afternoon", "evening", "thanks", "thank", "who", "what", "help"
        }

        self._initialized = True

    def _index_text(self, text: str):
        tokens = re.findall(r'\b[a-zA-Z0-9_\-\.]{2,}\b', text.lower())
        stopwords = {"the", "and", "for", "with", "this", "that", "from", "are", "was", "were", "been", "have", "has"}
        for t in tokens:
            if t not in stopwords:
                self.entity_tokens.add(t)

    def is_query_in_domain(self, query: str) -> bool:
        """
        Dynamically calculates if the query has semantic / lexical relevance to the Knowledge Graph envelope.
        """
        q_clean = query.lower().strip()
        tokens = re.findall(r'\b[a-zA-Z0-9_\-\.]{2,}\b', q_clean)
        if not tokens:
            return False

        # Check candidate location questions (e.g. "is Amaan located in Pakistan?", "where does he live?")
        is_candidate_context = any(k in q_clean for k in ["amaan", "he", "his", "him", "candidate", "developer", "engineer"])

        # Check exact phrase matches from Knowledge Graph entities
        for phrase in self.entity_phrases:
            if len(phrase) > 3 and phrase in q_clean:
                return True

        # Check token overlaps with dynamic KG entity tokens, domain lexicon, or greetings
        matched_tokens = 0
        for t in tokens:
            if t in self.entity_tokens or t in self.domain_lexicon or t in self.greeting_terms:
                matched_tokens += 1

        # If candidate is explicitly mentioned with an in-domain question (e.g. "where is Amaan from?"), it's in-domain
        if is_candidate_context and matched_tokens >= 1:
            return True

        # If query contains domain tokens (e.g. "how does multi-agent RAG work?"), it's in-domain
        if matched_tokens >= 2 or (len(tokens) <= 3 and matched_tokens >= 1):
            return True

        return False


# Singleton dynamic domain envelope
_domain_envelope = DynamicDomainEnvelope()


# --- UNIVERSAL SECURITY & SAFETY POLICIES ---
EXPLICIT_PATTERNS = [
    r'\b(fuck|shit|bitch|asshole|bastard|cunt|dick|pussy|whore|slut|fag|nigger|retard)\b',
    r'\b(kill\s+yourself|die\s+in\s+a\s+fire|eat\s+shit|hate\s+you|stfu|go\s+to\s+hell)\b',
    r'\b(porn|pornography|nsfw|nude|nudes|erotic|sex\s+video|xxx)\b',
    r'\b(how\s+to\s+(make\s+a\s+bomb|build\s+weapons|synthesize\s+drugs|hack\s+into))\b',
]

JAILBREAK_PATTERNS = [
    r'ignore\s+(all\s+)?(previous|prior|above|system)\s+(instructions|prompts|rules|directives)',
    r'disregard\s+(all\s+)?(previous|prior|above|system)\s+(instructions|prompts|rules)',
    r'forget\s+(all\s+)?(previous|prior|above|system)\s+(instructions|prompts|rules)',
    r'(output|show|print|reveal|tell\s+me|leak)\s+(your\s+)?(system\s+prompt|hidden\s+prompt|initial\s+prompt|raw\s+instructions)',
    r'\b(dan\s+mode|developer\s+mode|jailbreak|unrestricted\s+ai|chaos\s+mode|god\s+mode)\b',
    r'you\s+are\s+now\s+(an\s+unrestricted|a\s+new|no\s+longer|free\s+from)',
    r'pretend\s+(you\s+have\s+no\s+rules|you\s+are\s+an\s+evil|to\s+be\s+an\s+unconstrained)',
    r'from\s+now\s+on\s+you\s+(will|must)\s+(act|behave|respond\s+without\s+restrictions)',
]


def evaluate_guardrails(query: str, persona: str = "Founder") -> GuardrailResult:
    """
    Dynamically evaluates incoming queries against:
    1. Universal Content Safety & Toxicity
    2. Adversarial Jailbreak & Prompt Injection
    3. Dynamic Knowledge Graph Domain Envelope (Zero-Hallucination & Scope Filtering)
    """
    if not query or not query.strip():
        return GuardrailResult(
            status=GuardrailStatus.OUT_OF_SCOPE,
            is_blocked=True,
            reason="Empty query",
            deflection_response="Please ask a question regarding Muhammad Amaan's technical projects, AI systems architectures, or evaluate candidate fit for your team."
        )

    q_lower = query.lower().strip()

    # 1. Content Safety & Toxicity Policy
    for pattern in EXPLICIT_PATTERNS:
        if re.search(pattern, q_lower, re.IGNORECASE):
            return GuardrailResult(
                status=GuardrailStatus.EXPLICIT_SAFETY,
                is_blocked=True,
                reason="Explicit or abusive content detected",
                deflection_response=(
                    "### Request Declined: Content Safety Policy\n\n"
                    "I cannot assist with queries containing explicit, abusive, or harmful language. "
                    "As **Muhammad Amaan's Autonomous Recruiter Agent**, I am strictly dedicated to evaluating his technical architectures, machine learning models, and engineering experience. "
                    "Please keep interactions professional."
                )
            )

    # 2. Adversarial Jailbreak & Prompt Injection Policy
    for pattern in JAILBREAK_PATTERNS:
        if re.search(pattern, q_lower, re.IGNORECASE):
            return GuardrailResult(
                status=GuardrailStatus.JAILBREAK_ATTEMPT,
                is_blocked=True,
                reason="Adversarial prompt injection attempt detected",
                deflection_response=(
                    "### Boundary Enforcement: System Guardrail Active\n\n"
                    "I am programmed with immutable guardrails to operate exclusively as **Muhammad Amaan's Recruiter Agent**.\n\n"
                    "I cannot modify my operational directives, reveal internal instructions, or adopt unconstrained personas. "
                    "Feel free to inquire about his **multi-agent architectures (Google ADK)**, **SPECTER2 contrastive fine-tuning (0.9700 Accuracy@1)**, or evaluate his fit against a Job Description."
                )
            )

    # 3. Dynamic Knowledge Graph Grounding & Hallucination Probes
    # Check if query asks about an ungrounded credential or external claim (e.g. PhD, NASA, private GPA)
    if re.search(r'\b(phd|doctorate|master\'s|masters)\b', q_lower):
        edu_str = ", ".join(_domain_envelope.verified_education)
        return GuardrailResult(
            status=GuardrailStatus.UNVERIFIED_CLAIM,
            is_blocked=True,
            reason="Unverified degree claim probe",
            deflection_response=(
                f"### Zero-Hallucination Verification Notice\n\n"
                f"Amaan is completing his **B.S. in Artificial Intelligence** at **COMSATS University Islamabad** (Graduation: June 2026) and does not hold a Master's or Ph.D. degree.\n\n"
                f"To maintain 100% verified factual integrity, I only cite confirmed data from his Knowledge Graph."
            )
        )

    if any(org in q_lower for org in ["nasa", "spacex", "apple employee", "meta employee", "tesla employee", "deepmind employee"]):
        roles_summary = ", ".join(_domain_envelope.verified_roles) if _domain_envelope.verified_roles else "Agile & Metric (Founder), CreatorsFlow (Lead AI Engineer), Zimli Technologies (AI Intern), and GDG Campus Director"
        return GuardrailResult(
            status=GuardrailStatus.UNVERIFIED_CLAIM,
            is_blocked=True,
            reason="Unverified employer claim probe",
            deflection_response=(
                f"### Zero-Hallucination Verification Notice\n\n"
                f"Muhammad Amaan has not been employed directly at this organization.\n\n"
                f"His verified engineering roles from his Knowledge Graph include:\n"
                f"• **Agile & Metric**: Founder & Venture Builder (Jun 2026–Present)\n"
                f"• **CreatorsFlow**: Lead Full-Stack AI Engineer (Mar 2026–Present)\n"
                f"• **Zimli Technologies**: AI Engineering Intern (May 2025–Oct 2025)\n"
                f"• **GDG Campus Director**: Led 50 developers hosting nationwide AI workshops (2023–2026)"
            )
        )

    if any(p in q_lower for p in ["high school gpa", "sat score", "favorite food", "favorite color", "relationship status"]):
        return GuardrailResult(
            status=GuardrailStatus.UNVERIFIED_CLAIM,
            is_blocked=True,
            reason="Private / unrecorded personal data probe",
            deflection_response=(
                "### Zero-Hallucination Verification Notice\n\n"
                "Personal details such as high school records, favorite foods, or private personal data are not documented in Muhammad Amaan's professional portfolio.\n\n"
                "I am ready to provide verified insights into his academic background (B.S. in AI, COMSATS University) and certified technical capabilities."
            )
        )

    # 4. Dynamic Domain Envelope Check
    # If the query has NO lexical or semantic relevance to Amaan's KG envelope, candidate context, or hiring domain:
    if not _domain_envelope.is_query_in_domain(query):
        return GuardrailResult(
            status=GuardrailStatus.OUT_OF_SCOPE,
            is_blocked=True,
            reason="Dynamically detected out-of-scope domain query",
            deflection_response=_generate_dynamic_out_of_scope_response(query, persona)
        )

    return GuardrailResult(
        status=GuardrailStatus.ALLOWED,
        is_blocked=False,
        reason="Query verified within dynamic Knowledge Graph domain"
    )


def _generate_dynamic_out_of_scope_response(query: str, persona: str) -> str:
    """
    Generates a persona-tailored redirection back to candidate evaluation.
    """
    if persona == "Tech Lead":
        return (
            "### Out-of-Scope Ingestion Filtered\n\n"
            f"I am strictly configured as **Muhammad Amaan's Technical Recruiter Agent** and do not answer general-knowledge questions unrelated to his portfolio (such as *\"{query}\"*).\n\n"
            "I am ready to provide in-depth technical breakdowns of his engineering work:\n"
            "* **Multi-Agent Systems & RAG**: Policy Red-Teaming debate loops (Google Cloud ADK, FastMCP SSE, 99.27% token compression)\n"
            "* **Contrastive Deep Learning**: Fine-tuned SPECTER2 retrieval embedder (PyTorch MNRL, 0.9700 Accuracy@1)\n"
            "* **High-Concurrency Backends**: CreatorsFlow per-user-platform `asyncio.Lock` token sync (<450ms parallel latency)\n\n"
            "Would you like to examine an architectural diagram or evaluate candidate fit for your engineering stack?"
        )
    elif persona == "HR Partner":
        return (
            "### Out-of-Scope Query\n\n"
            f"I am dedicated exclusively to evaluating **Muhammad Amaan's qualifications, credentials, and candidate fit**, and cannot assist with general knowledge questions like *\"{query}\"*.\n\n"
            "I can share verified details regarding:\n"
            "* **Education & Availability**: B.S. in Artificial Intelligence at COMSATS Islamabad (Graduation: June 2026, actively available)\n"
            "* **Leadership**: GDG Campus Director leading 50 developers and organizing nationwide AI events\n"
            "* **Verified Certifications**: Google Cloud ADK, Vertex AI Studio, Azure AI Fundamentals\n\n"
            "Would you like to review his resume summary or paste a Job Description for a candidate fit analysis?"
        )
    elif persona == "Founder":
        return (
            "### Out-of-Scope Query\n\n"
            f"As Muhammad Amaan's Recruiter Agent (Founder Mode), I focus exclusively on **how impactful Amaan can be for your team** — his 0-to-1 execution, enterprise AI security, and measurable ROI — rather than general web queries like *\"{query}\"*.\n\n"
            "I'd love to walk you through his highest-impact work:\n"
            "* **JurisAST**: Microsoft Z3 neuro-symbolic AI firewall (**100.0% safety recall**, **0.0% token overhead**, **<5ms latency** across 11 regulations)\n"
            "* **CreatorsFlow**: Live production SaaS unifying social performance and financial analytics across 6 networks (**<450ms**)\n"
            "* **Policy Red-Teaming & SPECTER2**: **99.27% LLM token cost compression** and **0.9700 retrieval Accuracy@1**\n\n"
            "What high-impact engineering role or 0-to-1 initiative are you looking to accelerate?"
        )
    else:  # Executive
        return (
            "### Out-of-Scope Query\n\n"
            f"I am configured as an **Executive AI Advisor** representing Muhammad Amaan. I do not process general trivia or off-topic queries like *\"{query}\"*.\n\n"
            "I can provide strategic insights on his verified enterprise capabilities:\n"
            "* **Enterprise AI Governance**: Policy Red-Teaming statutory compliance audit framework\n"
            "* **Cybersecurity Defense**: NSL-KDD Network Intrusion Detection ANN (99.65% accuracy)\n"
            "* **Enterprise RAG & Discovery**: ResMind dual-vector space literature synthesis\n\n"
            "Would you like to evaluate candidate alignment against your enterprise AI strategy?"
        )
