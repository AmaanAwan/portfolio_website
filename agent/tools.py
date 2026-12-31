"""
Google ADK / GenAI Tool Registry for Muhammad Amaan's Recruiter Agent.
Each function is typed and docstring-annotated for native Gemini function calling.
"""

from typing import Dict, Any, List, Optional
try:
    from graph_rag import GraphRAGEngine
except ImportError:
    from .graph_rag import GraphRAGEngine

rag_engine = GraphRAGEngine()

def query_knowledge_graph(query: str, max_hops: int = 2) -> Dict[str, Any]:
    """
    Performs multi-hop Graph RAG traversal across Amaan's projects, experience, skills, and metrics.

    Args:
        query: Search keywords or topic (e.g. 'SPECTER2 fine-tuning accuracy', 'FastAPI OAuth lock', 'Policy Red-Team')
        max_hops: Number of edge traversals (default: 2)

    Returns:
        Dictionary containing traversal traces, seed nodes, and retrieved entity nodes.
    """
    return rag_engine.query_graph(query, max_hops=max_hops)

def get_project_deep_dive(project_id: str) -> Dict[str, Any]:
    """
    Retrieves full architectural breakdown, code mechanics, metrics, and repo links for a specific project.

    Args:
        project_id: Unique slug of the project ('jurisast', 'policy_red_team', 'creatorsflow', 'specter2_finetune', 'resmind', 'deepfake_detector', 'nids_ann')

    Returns:
        Dictionary with project details, linked techniques, technologies, and achievements.
    """
    node = rag_engine.nodes.get(project_id)
    if not node:
        # Check alias lookup
        for n_id, n in rag_engine.nodes.items():
            if project_id.lower() in [a.lower() for a in n.get("aliases", [])] or project_id.lower() in n.get("label", "").lower():
                node = n
                project_id = n_id
                break

    if not node:
        return {"error": f"Project '{project_id}' not found. Available projects: jurisast, policy_red_team, creatorsflow, specter2_finetune, resmind, deepfake_detector, nids_ann"}

    connected_skills = []
    connected_techniques = []
    connected_metrics = []

    for edge in rag_engine.edges:
        if edge["source"] == project_id:
            target = rag_engine.nodes.get(edge["target"])
            if target:
                if target.get("type") == "SKILL":
                    connected_skills.append(target.get("label"))
                elif target.get("type") == "TECHNIQUE":
                    connected_techniques.append(target.get("label"))
                elif target.get("type") == "METRIC":
                    connected_metrics.append(f"{target.get('label')}: {target.get('detail')}")

    return {
        "project": node,
        "skills": connected_skills,
        "techniques": connected_techniques,
        "metrics": connected_metrics,
        "github": node.get("github", ""),
        "demo": node.get("demo", ""),
        "docs": node.get("docs", "")
    }

def get_work_experience(company_or_role: str = "all") -> Dict[str, Any]:
    """
    Retrieves career chronology, founder experience, leadership, and employment history.

    Args:
        company_or_role: Specific company or role ('agile_metric', 'rezinx', 'creatorsflow', 'zimli', 'gdg', 'all')

    Returns:
        Structured work experience details.
    """
    exp_nodes = [n for n in rag_engine.nodes.values() if n.get("type") == "EXPERIENCE"]
    if company_or_role.lower() != "all":
        q = company_or_role.lower()
        matched = [n for n in exp_nodes if q in n.get("label", "").lower() or q in n.get("company", "").lower() or any(q in a.lower() for a in n.get("aliases", []))]
        if matched:
            return {"experiences": matched}

    return {"experiences": exp_nodes}

def evaluate_job_description_fit(jd_text: str) -> Dict[str, Any]:
    """
    Evaluates candidate alignment against a provided Job Description (JD), returning fit score, matched competencies, and architectural evidence.

    Args:
        jd_text: The full text of the Job Description or role requirements.

    Returns:
        Dictionary with fit score percentage, matched skills, techniques, relevant projects, and synthesis.
    """
    jd_lower = jd_text.lower()
    
    # Check direct lexical matches against all Knowledge Graph nodes
    direct_matched_nodes = []
    for nid, node in rag_engine.nodes.items():
        label = node.get("label", "").lower()
        aliases = [a.lower() for a in node.get("aliases", [])]
        category = node.get("category", "").lower()
        
        if label in jd_lower or any(a in jd_lower for a in aliases if len(a) > 2) or (category and category in jd_lower):
            direct_matched_nodes.append(node)

    matched_skills = list({n["label"] for n in direct_matched_nodes if n.get("type") == "SKILL"})
    matched_techniques = list({n["label"] for n in direct_matched_nodes if n.get("type") == "TECHNIQUE"})
    matched_projects = list({n["label"] for n in direct_matched_nodes if n.get("type") == "PROJECT"})
    matched_metrics = list({n["label"] for n in direct_matched_nodes if n.get("type") == "METRIC"})

    # Check if this is an off-domain / non-software job description
    total_direct_matches = len(matched_skills) + len(matched_techniques) + len(matched_projects)
    
    if total_direct_matches == 0:
        # Off-domain role (e.g. Accountant, Civil Engineer, Chef)
        score = 25
        return {
            "fit_score_percentage": score,
            "matched_skills": [],
            "matched_techniques": [],
            "relevant_projects": [],
            "key_achievements": [],
            "summary": f"This Job Description focuses on domains outside Muhammad Amaan's primary specialization. Amaan is an AI Systems Architect & Full-Stack AI Engineer (estimated fit: {score}%). He specializes in multi-agent systems, contrastive retrieval fine-tuning, and high-concurrency backends."
        }

    # Technical JD calculation
    base_score = 70
    score = min(99, max(72, base_score + (len(matched_skills) * 4) + (len(matched_projects) * 5) + (len(matched_techniques) * 3)))
    top_projects = matched_projects[:3] if matched_projects else ["JurisAST", "CreatorsFlow", "Policy Red-Teaming"]

    return {
        "fit_score_percentage": score,
        "matched_skills": matched_skills or ["Large Language Models & Agentic AI", "FastAPI & Backend Concurrency"],
        "matched_techniques": matched_techniques or ["Asyncio.Lock Mutex Concurrency Guard", "Hierarchical RAG"],
        "relevant_projects": top_projects,
        "key_achievements": matched_metrics or ["0.9700 Retrieval Accuracy@1", "99.27% Token Compression", "<450ms Latency"],
        "summary": f"Muhammad Amaan exhibits a {score}% direct skill and architectural alignment with this Job Description. He brings production-proven experience building multi-agent systems (Google ADK), high-concurrency FastAPI backends, and fine-tuning contrastive dense retrieval models."
    }

def get_candidate_profile() -> Dict[str, Any]:
    """
    Retrieves high-level candidate profile, education, certifications, contact info, and availability.
    """
    return {
        "candidate": rag_engine.candidate,
        "skills_summary": [n["label"] for n in rag_engine.nodes.values() if n.get("type") == "SKILL"],
        "core_projects": [n["label"] for n in rag_engine.nodes.values() if n.get("type") == "PROJECT"]
    }

# Export registry of callable tool functions for Google GenAI SDK
ALL_TOOLS = [
    query_knowledge_graph,
    get_project_deep_dive,
    get_work_experience,
    evaluate_job_description_fit,
    get_candidate_profile
]
