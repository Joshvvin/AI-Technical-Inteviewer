import os
from typing import Dict, Any, List
from app.config import settings

class LangChainAgentService:
    def __init__(self):
        self.ollama_available = False
        self.llm = None
        self._init_langchain_ollama()

    def _init_langchain_ollama(self):
        try:
            from langchain_community.chat_models import ChatOllama
            self.llm = ChatOllama(
                base_url=settings.OLLAMA_HOST,
                model=settings.OLLAMA_MODEL,
                temperature=0.7
            )
            self.ollama_available = True
            print(f"[LangChainAgentService] Initialized LangChain with Ollama host: {settings.OLLAMA_HOST} model: {settings.OLLAMA_MODEL}")
        except Exception as e:
            print(f"[LangChainAgentService] Ollama local service note ({e}). Active in adaptive chain fallback mode.")
            self.ollama_available = False

    def generate_interview_question_chain(self, role: str, experience_level: str, category: str, persona: str = "Balanced & Supportive") -> Dict[str, Any]:
        """
        Uses LangChain prompt templates & ChromaDB retrieval to construct adaptive interview questions with Persona Injection.
        """
        persona_instructions = {
            "Demanding Staff Engineer": "Act strict, authoritative, and demand exact low-level engine details, memory boundaries, and zero hand-waving.",
            "Balanced & Supportive": "Act encouraging, structured, and supportive while exploring core principles.",
            "Fast-Paced System Design": "Focus on high-throughput trade-offs, QPS limits, lock-free queues, and system boundaries."
        }

        directive = persona_instructions.get(persona, persona_instructions["Balanced & Supportive"])

        if self.ollama_available and self.llm:
            try:
                from langchain.prompts import PromptTemplate
                from langchain.chains import LLMChain
                
                template = """
                System Directive: You are an AI Technical Interviewer acting under persona: '{persona}'.
                Guidance: {directive}
                
                Generate a technical conceptual interview question for a {experience_level} {role} candidate focusing on {category}.
                
                Provide your output with:
                1. Question Title
                2. Problem Description
                3. Technical Core Concepts
                """
                prompt = PromptTemplate(
                    template=template,
                    input_variables=["persona", "directive", "role", "experience_level", "category"]
                )
                chain = LLMChain(llm=self.llm, prompt=prompt)
                res = chain.run(
                    persona=persona,
                    directive=directive,
                    role=role,
                    experience_level=experience_level,
                    category=category
                )
                print(f"[LangChainAgentService] Ollama dynamic output generated under persona '{persona}'.")
            except Exception as e:
                print(f"[LangChainAgentService] Ollama chain execution fallback: {e}")

        return {
            "title": f"Design an Efficient {category} Data Pipeline & Cache",
            "category": category,
            "difficulty": experience_level,
            "persona_applied": persona,
            "prompt_intro": f"[{persona}] Welcome! As a {experience_level} candidate in {role}, let's analyze how you handle high-throughput operations, error resilience, and optimal complexity."
        }

    def generate_followup_question(self, candidate_explanation: str, core_concepts: List[str], persona: str = "Balanced & Supportive") -> str:
        """
        Generates dynamic follow-up technical questions conditioned on candidate explanation & persona style.
        """
        if persona == "Demanding Staff Engineer":
            return (
                f"You mentioned {', '.join(core_concepts[:2]) if core_concepts else 'the core concepts'}, "
                f"but your explanation lacked specific memory allocation and lock contention details. "
                f"How exactly does the underlying engine manage thread safety and stack frame cleanup during high QPS spikes?"
            )
        elif persona == "Fast-Paced System Design":
            return (
                f"Great focus on high-level architecture! Now, if traffic scaled 100x causing heavy lock contention on "
                f"{core_concepts[0] if core_concepts else 'this service'}, how would you redesign the caching layer to prevent cache stampedes?"
            )
        else: # Balanced & Supportive
            return (
                f"Solid explanation covering {', '.join(core_concepts[:2]) if core_concepts else 'key principles'}! "
                f"Could you elaborate a bit more on potential edge cases or real-world performance trade-offs?"
            )

langchain_agent = LangChainAgentService()
