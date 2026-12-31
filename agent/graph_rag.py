import json
import re
import os
from typing import List, Dict, Any, Tuple, Optional

class GraphRAGEngine:
    def __init__(self, kg_path: Optional[str] = None):
        if kg_path is None:
            kg_path = os.path.join(os.path.dirname(__file__), "knowledge_graph.json")
            if not os.path.exists(kg_path):
                # Check root or parent directory fallback
                alt_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), "agent", "knowledge_graph.json")
                if os.path.exists(alt_path):
                    kg_path = alt_path

        with open(kg_path, "r", encoding="utf-8") as f:
            self.data = json.load(f)

        self.candidate = self.data.get("candidate", {})
        self.nodes = {n["id"]: n for n in self.data.get("nodes", [])}
        self.edges = self.data.get("edges", [])

        # Build adjacency maps for multi-hop graph traversal
        self.outgoing: Dict[str, List[Tuple[str, str]]] = {}
        self.incoming: Dict[str, List[Tuple[str, str]]] = {}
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
        stopwords = {
            "the", "a", "an", "is", "are", "was", "were", "what", "how", "who", "which",
            "about", "for", "in", "on", "with", "does", "do", "did", "tell", "me", "amaan",
            "his", "he", "him", "has", "have", "had", "can", "could", "would", "and", "or",
            "to", "from", "at", "by", "of", "this", "that"
        }
        return [t for t in tokens if len(t) > 1 and t not in stopwords]

    @staticmethod
    def is_greeting(query: str) -> bool:
        q_clean = re.sub(r'[^\w\s]', '', query.strip().lower()).strip()
        greeting_words = {"hi", "hello", "hey", "hola", "sup", "yo", "greetings", "howdy"}
        if q_clean in greeting_words:
            return True
        if any(q_clean.startswith(w + " ") for w in greeting_words):
            return True
        if q_clean in {
            "good morning", "good afternoon", "good evening", "how are you",
            "who are you", "what can you do", "introduce yourself", "help"
        }:
            return True
        return False

    def query_graph(self, query: str, max_hops: int = 2) -> Dict[str, Any]:
        """
        Executes multi-hop Graph RAG traversal starting from seed nodes matching keywords and aliases.
        """
        keywords = self.extract_keywords(query)
        q_lower = query.lower()
        matched_node_ids = set()

        # Seed matching across labels, aliases, summaries, and descriptions
        for node_id, node in self.nodes.items():
            label = node.get("label", "").lower()
            aliases = [a.lower() for a in node.get("aliases", [])]
            summary = node.get("summary", "").lower()
            desc = node.get("description", "").lower()
            detail = node.get("detail", "").lower()
            category = node.get("category", "").lower()

            # Exact alias / label substring match
            if label in q_lower or any(alias in q_lower for alias in aliases):
                matched_node_ids.add(node_id)
                continue

            # Keyword overlap match
            searchable_text = f"{label} {' '.join(aliases)} {summary} {desc} {detail} {category}"
            if any(kw in searchable_text for kw in keywords):
                matched_node_ids.add(node_id)

        # If query is a greeting, do not perform unprompted graph expansion
        if self.is_greeting(query):
            return {
                "query": query,
                "is_greeting": True,
                "matched_seeds": [],
                "total_visited_nodes": 0,
                "traversal_trace": [],
                "retrieved_nodes": [],
                "candidate_context": self.candidate
            }

        # If no seeds matched for a non-greeting query, fall back to core project nodes
        if not matched_node_ids:
            matched_node_ids = {"jurisast", "policy_red_team", "creatorsflow", "specter2_finetune", "resmind"}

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
            "traversal_trace": traversal_trace[:15],
            "retrieved_nodes": retrieved_nodes,
            "candidate_context": self.candidate
        }

    def format_context_for_prompt(self, rag_result: Dict[str, Any], persona: str = "Founder") -> str:
        """
        Formats retrieved graph nodes into a structured context string for Gemini models.
        """
        nodes = rag_result.get("retrieved_nodes", [])
        cand = rag_result.get("candidate_context", self.candidate)

        lines = [
            "=== CANDIDATE PROFILE ===",
            f"Name: {cand.get('name')}",
            f"Title: {cand.get('title')}",
            f"Location: {cand.get('location')}",
            f"Education: {cand.get('education', {}).get('degree')} at {cand.get('education', {}).get('institution')} ({cand.get('education', {}).get('graduation')})",
            f"Certifications: {', '.join(cand.get('education', {}).get('certifications', []))}",
            f"Availability: {cand.get('availability')}",
            f"Contact: {cand.get('email')} | GitHub: {cand.get('github')} | LinkedIn: {cand.get('linkedin')}",
            "",
            f"=== RETRIEVED KNOWLEDGE GRAPH ENTITIES ({len(nodes)} entities) ==="
        ]

        for node in nodes:
            ntype = node.get("type")
            label = node.get("label")
            if ntype == "PROJECT":
                lines.append(f"\n[PROJECT] {label} (Status: {node.get('status')})")
                lines.append(f"  Summary: {node.get('summary')}")
                lines.append(f"  Architecture & Mechanics: {node.get('description')}")
                if node.get("github"):
                    lines.append(f"  GitHub: {node.get('github')}")
                if node.get("demo"):
                    lines.append(f"  Live Demo: {node.get('demo')}")
                if node.get("docs"):
                    lines.append(f"  Docs: {node.get('docs')}")
            elif ntype == "EXPERIENCE":
                lines.append(f"\n[EXPERIENCE] {label} ({node.get('period')})")
                lines.append(f"  Role: {node.get('role')} at {node.get('company')}")
                lines.append(f"  Details: {node.get('description')}")
            elif ntype == "CERTIFICATION":
                lines.append(f"[CERTIFICATION] {label} (Issuer: {node.get('issuer')}, Date: {node.get('date')}): {node.get('summary')} - {node.get('detail')}")
            elif ntype == "SKILL":
                lines.append(f"[SKILL] {label} ({node.get('category')}): {node.get('detail')}")
            elif ntype == "TECHNIQUE":
                lines.append(f"[TECHNIQUE] {label} ({node.get('category')}): {node.get('detail')}")
            elif ntype == "METRIC":
                lines.append(f"[METRIC] {label}: {node.get('detail')}")
            elif ntype == "ROLE":
                lines.append(f"[TARGET ROLE] {label}: {node.get('fit_reason')}")

        return "\n".join(lines)

if __name__ == "__main__":
    engine = GraphRAGEngine()
    res = engine.query_graph("How does CreatorsFlow solve OAuth concurrency?")
    print(f"Retrieved {len(res['retrieved_nodes'])} nodes.")
    print(engine.format_context_for_prompt(res))
