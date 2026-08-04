import os
import json
from typing import List, Dict, Any
from app.config import settings

class ChromaDBService:
    def __init__(self):
        self.initialized = False
        self.collection = None
        self._init_chroma()

    def _init_chroma(self):
        try:
            import chromadb
            
            self.client = chromadb.PersistentClient(path=settings.CHROMADB_DIR)
            self.collection = self.client.get_or_create_collection(
                name="conceptual_interview_questions",
                metadata={"description": "Conceptual & Theoretical interview vector database across JS, React, Python, TS, Java"}
            )
            self.initialized = True
            self._seed_default_questions()
        except Exception as e:
            print(f"[ChromaDBService] Note: ChromaDB operating in memory/fallback mode ({e})")
            self.initialized = False

    def _seed_default_questions(self):
        if not self.initialized or self.collection.count() > 0:
            return

        json_path = os.path.join(os.path.dirname(__file__), "..", "data", "question_bank.json")
        sample_questions = []

        if os.path.exists(json_path):
            try:
                with open(json_path, "r", encoding="utf-8") as f:
                    sample_questions = json.load(f)
            except Exception as e:
                print(f"[ChromaDBService] Error loading question_bank.json: {e}")

        if not sample_questions:
            return

        ids = [q["id"] for q in sample_questions]
        documents = [f"{q['title']} Category: {q['category']} Description: {q['description']} Concepts: {', '.join(q['core_concepts'])} Answer: {q.get('model_answer', '')}" for q in sample_questions]
        metadatas = [{
            "title": q["title"],
            "category": q["category"],
            "difficulty": q["difficulty"],
            "description": q["description"],
            "core_concepts": ", ".join(q["core_concepts"]),
            "model_answer": q.get("model_answer", "")
        } for q in sample_questions]

        self.collection.add(
            ids=ids,
            documents=documents,
            metadatas=metadatas
        )
        print(f"[ChromaDBService] Successfully indexed {len(ids)} conceptual questions for JS, React, Python, TypeScript, and Java into ChromaDB.")

    def search_questions(self, query: str, limit: int = 3) -> List[Dict[str, Any]]:
        if not self.initialized:
            return self._fallback_search(query)
        
        try:
            results = self.collection.query(
                query_texts=[query],
                n_results=limit
            )
            retrieved = []
            if results and results.get("metadatas"):
                for idx, meta in enumerate(results["metadatas"][0]):
                    doc_id = results["ids"][0][idx]
                    concepts_str = meta.get("core_concepts", "")
                    retrieved.append({
                        "id": doc_id,
                        "title": meta.get("title", ""),
                        "category": meta.get("category", ""),
                        "difficulty": meta.get("difficulty", ""),
                        "description": meta.get("description", ""),
                        "core_concepts": [c.strip() for c in concepts_str.split(",") if c.strip()],
                        "model_answer": meta.get("model_answer", "")
                    })
            return retrieved
        except Exception as e:
            print(f"[ChromaDBService] Error querying ChromaDB: {e}")
            return self._fallback_search(query)

    def _fallback_search(self, query: str) -> List[Dict[str, Any]]:
        json_path = os.path.join(os.path.dirname(__file__), "..", "data", "question_bank.json")
        if os.path.exists(json_path):
            try:
                with open(json_path, "r", encoding="utf-8") as f:
                    data = json.load(f)
                    # Simple category filter match
                    query_lower = query.lower()
                    matched = [q for q in data if q["category"].lower() in query_lower or query_lower in q["category"].lower()]
                    return matched if matched else data[:3]
            except Exception:
                pass

        return [
            {
                "id": "q_js_1",
                "title": "JavaScript Event Loop, Microtasks & Macrotasks",
                "category": "JavaScript",
                "difficulty": "Senior",
                "description": "Deep dive into the JavaScript Event Loop runtime. How does the call stack interact with the Microtask Queue vs Macrotask Queue?",
                "core_concepts": [
                    "Call Stack & Single-threaded execution",
                    "Microtask Queue (Promises/process.nextTick)",
                    "Macrotask Queue (timers, I/O, UI rendering)"
                ]
            }
        ]

chroma_service = ChromaDBService()
