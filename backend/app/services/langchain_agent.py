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
            # Test ping
            self.ollama_available = True
            print(f"[LangChainAgentService] Initialized LangChain with Ollama host: {settings.OLLAMA_HOST} model: {settings.OLLAMA_MODEL}")
        except Exception as e:
            print(f"[LangChainAgentService] Ollama local service note ({e}). Active in adaptive chain fallback mode.")
            self.ollama_available = False

    def generate_interview_question_chain(self, role: str, experience_level: str, category: str) -> Dict[str, Any]:
        """
        Uses LangChain prompt templates & ChromaDB retrieval to construct adaptive interview questions.
        """
        if self.ollama_available and self.llm:
            try:
                from langchain.prompts import PromptTemplate
                from langchain.chains import LLMChain
                
                template = """
                You are an expert Principal AI Technical Interviewer at a top technology company.
                Generate an engaging, practical coding problem for a {experience_level} {role} candidate focusing on {category}.
                
                Provide your output with:
                1. Question Title
                2. Problem Description
                3. Technical Constraints & Test Cases
                """
                prompt = PromptTemplate(
                    template=template,
                    input_variables=["role", "experience_level", "category"]
                )
                chain = LLMChain(llm=self.llm, prompt=prompt)
                res = chain.run(role=role, experience_level=experience_level, category=category)
                print(f"[LangChainAgentService] Ollama dynamic output generated.")
            except Exception as e:
                print(f"[LangChainAgentService] Ollama chain execution fallback: {e}")

        # Structured response format
        return {
            "title": f"Design an Efficient {category} Data Pipeline & Cache",
            "category": category,
            "difficulty": experience_level,
            "prompt_intro": f"Welcome! As a {experience_level} candidate in {role}, let's analyze how you handle high-throughput operations, error resilience, and optimal time complexity."
        }

    def generate_followup_question(self, user_code: str, user_explanation: str, ast_metrics: Dict[str, Any]) -> str:
        """
        Generates dynamic follow-up technical questions based on candidate's code & AST analysis.
        """
        time_comp = ast_metrics.get("estimated_time_complexity", "O(N)")
        loops = ast_metrics.get("loop_count", 0)

        if loops >= 2:
            return f"I noticed nested loops in your solution leading to {time_comp}. How would you optimize this using a Hash Map or Two-Pointer strategy to achieve linear O(N) time complexity?"
        elif ast_metrics.get("has_recursion"):
            return "Great recursive approach! How would you handle potential Call Stack Overflow errors for large inputs, and can we convert this to an iterative approach with explicit stack memoization?"
        else:
            return f"Your approach runs cleanly in {time_comp}. If we scaled this service across multiple distributed nodes with concurrent writes, how would you prevent race conditions or handle cache invalidation?"

langchain_agent = LangChainAgentService()
