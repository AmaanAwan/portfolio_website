import json
import re
import os
from typing import List, Dict, Any, Tuple

class GraphRAGEngine:
    def __init__(self, kg_path: str = None):
        if kg_path is None:
            kg_path = os.path.join(os.path.dirname(__file__), "knowledge_graph.json")
        
        with open(kg_path, "r", encoding="utf-8") as f:
            self.data = json.load(f)
            
        self.candidate = self.data.get("candidate", {})
        self.nodes = {n["id"]: n for n in self.data.get("nodes", [])}
        self.edges = self.data.get("edges", [])
        
        # Build adjacency maps for multi-hop graph traversal
        self.outgoing = {}
        self.incoming = {}
        for edge in self.edges:
            src = edge["source"]
            tgt = edge["target"]
            rel = edge.get("relation", "CONNECTED_TO")
            
            if src not in self.outgoing:
                self.outgoing[src] = []
            self.outgoing[src].append((tgt, rel))
            
            if tgt not in self.incoming:
                self.incoming[tgt] = []
            self.incoming[tgt].append((src, rel))

    def extract_keywords(self, query: str) -> List[str]:
        tokens = re.findall(r'\b\w+\b', query.lower())
        stopwords = {"the", "a", "an", "is", "are", "what", "how", "who", "which", "about", "for", "in", "on", "with", "does", "amaan", "his"}
        return [t for t in tokens if t not in stopwords]

    def query_graph(self, query: str, max_hops: int = 2) -> Dict[str, Any]:
        """
        Executes multi-hop Graph RAG traversal starting from key nodes matching the query keywords.
        """
        keywords = self.extract_keywords(query)
        matched_node_ids = set()
        
        # Seed matching
        for node_id, node in self.nodes.items():
            searchable_text = (node.get("label", "") + " " + node.get("summary", "") + " " + node.get("description", "") + " " + node.get("category", "")).lower()
            if any(kw in searchable_text for kw in keywords):
                matched_node_ids.add(node_id)
                
        # Multi-hop traversal
        visited = set(matched_node_ids)
        current_layer = set(matched_node_ids)
        traversal_trace = []
        
        for hop in range(max_hops):
            next_layer = set()
            for nid in current_layer:
                # Traverse outgoing
                for tgt, rel in self.outgoing.get(nid, []):
                    traversal_trace.append({
                        "hop": hop + 1,
                        "from": self.nodes.get(nid, {}).get("label", nid),
                        "relation": rel,
                        "to": self.nodes.get(tgt, {}).get("label", tgt)
                    })
                    if tgt not in visited:
                        visited.add(tgt)
                        next_layer.add(tgt)
                        
                # Traverse incoming
                for src, rel in self.incoming.get(nid, []):
                    traversal_trace.append({
                        "hop": hop + 1,
                        "from": self.nodes.get(src, {}).get("label", src),
                        "relation": rel,
                        "to": self.nodes.get(nid, {}).get("label", nid)
                    })
                    if src not in visited:
                        visited.add(src)
                        next_layer.add(src)
            current_layer = next_layer
            
        retrieved_nodes = [self.nodes[nid] for nid in visited if nid in self.nodes]
        
        return {
            "query": query,
            "matched_seeds": list(matched_node_ids),
            "total_visited_nodes": len(visited),
            "traversal_trace": traversal_trace[:15], # cap trace preview
            "retrieved_nodes": retrieved_nodes,
            "candidate_context": self.candidate
        }

    def format_context_for_prompt(self, rag_result: Dict[str, Any], persona: str = "Tech Lead") -> str:
        """
        Formats retrieved graph nodes into a structured context string for Gemini models.
        """
        nodes = rag_result.get("retrieved_nodes", [])
        cand = rag_result.get("candidate_context", {})
        
        context_parts = [
            f"=== CANDIDATE PROFILE ===",
            f"Name: {cand.get('name')}",
            f"Title: {cand.get('title')}",
            f"Degree: {cand.get('education', {}).get('degree')} at {cand.get('education', {}).get('institution')}",
            f"Certifications: {', '.join(cand.get('education', {}).get('certifications', []))}",
            f"Target Availability: {cand.get('availability')}\n",
            f"=== GRAPH RAG RETRIEVED ENTITIES ({len(nodes)} entities) ==="
        ]
        
        for node in nodes:
            ntype = node.get("type")
            label = node.get("label")
            if ntype == "PROJECT":
                context_parts.append(f"[PROJECT] {label} ({node.get('status')})")
                context_parts.append(f"  Summary: {node.get('summary')}")
                context_parts.append(f"  Details: {node.get('description')}")
            elif ntype == "TECHNIQUE":
                context_parts.append(f"[TECHNIQUE] {label}: {node.get('detail', '')}")
            elif ntype == "METRIC":
                context_parts.append(f"[METRIC] {label}: {node.get('detail', '')}")
            elif ntype == "TECHNOLOGY":
                context_parts.append(f"[TECH] {label} ({node.get('category', '')})")
            elif ntype == "ROLE":
                context_parts.append(f"[ROLE FIT] {label}: {node.get('fit_reason', '')}")

        return "\n".join(context_parts)

if __name__ == "__main__":
    engine = GraphRAGEngine()
    res = engine.query_graph("Tell me about PyTorch contrastive learning accuracy")
    print(f"Retrieved {len(res['retrieved_nodes'])} nodes.")
    print(engine.format_context_for_prompt(res))
