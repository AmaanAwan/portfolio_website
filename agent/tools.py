from typing import Dict, Any, List
from graph_rag import GraphRAGEngine

rag_engine = GraphRAGEngine()

def query_knowledge_graph(query: str, max_hops: int = 2) -> Dict[str, Any]:
    """
    Tool function for Google ADK Agent: Performs multi-hop Graph RAG traversal over candidate entity graph.
    
    Args:
        query: The user query string (e.g. 'PyTorch contrastive learning accuracy')
        max_hops: Graph search depth (default: 2)
        
    Returns:
        Dictionary containing traversal traces, seed nodes, and retrieved entity nodes.
    """
    return rag_engine.query_graph(query, max_hops=max_hops)

def get_project_deep_dive(project_id: str) -> Dict[str, Any]:
    """
    Tool function for Google ADK Agent: Retrieves full architectural node breakdown and metrics for a specific project.
    
    Args:
        project_id: Unique slug of the project ('creatorsflow', 'specter2_finetune', 'resmind', 'deepfake_detector', 'nids_ann')
    """
    node = rag_engine.nodes.get(project_id)
    if not node:
        return {"error": f"Project '{project_id}' not found in knowledge graph."}
        
    # Gather connected edges
    connected_tech = []
    connected_techniques = []
    connected_metrics = []
    
    for edge in rag_engine.edges:
        if edge["source"] == project_id:
            target_node = rag_engine.nodes.get(edge["target"])
            if target_node:
                if target_node["type"] == "TECHNOLOGY":
                    connected_tech.append(target_node["label"])
                elif target_node["type"] == "TECHNIQUE":
                    connected_techniques.append(target_node["label"])
                elif target_node["type"] == "METRIC":
                    connected_metrics.append(target_node["label"])
                    
    return {
        "project": node,
        "technologies": connected_tech,
        "techniques": connected_techniques,
        "metrics": connected_metrics
    }

def evaluate_job_description_fit(jd_text: str) -> Dict[str, Any]:
    """
    Tool function for Google ADK Agent: Evaluates candidate alignment against a provided Job Description (JD).
    """
    # Query graph for matching keywords in JD
    rag_res = rag_engine.query_graph(jd_text, max_hops=2)
    matching_nodes = rag_res["retrieved_nodes"]
    
    matched_tech = [n["label"] for n in matching_nodes if n["type"] == "TECHNOLOGY"]
    matched_techniques = [n["label"] for n in matching_nodes if n["type"] == "TECHNIQUE"]
    matched_projects = [n["label"] for n in matching_nodes if n["type"] == "PROJECT"]
    matched_metrics = [n["label"] for n in matching_nodes if n["type"] == "METRIC"]
    
    score = min(98, 70 + (len(matched_tech) * 3) + (len(matched_projects) * 5))
    
    return {
        "fit_score_percentage": score,
        "matched_technologies": matched_tech,
        "matched_techniques": matched_techniques,
        "relevant_projects": matched_projects,
        "key_achievements": matched_metrics,
        "summary": f"Muhammad Amaan strongly matches this role with a calculated alignment score of {score}%, supported by direct experience in {', '.join(matched_projects[:2])}."
    }
