from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class InterviewStartRequest(BaseModel):
    role: str = Field(..., example="Frontend Engineer")
    experience_level: str = Field(..., example="Senior") # Junior, Mid, Senior, Lead
    focus_topics: List[str] = Field(default_factory=list)
    interviewer_persona: str = Field(default="Balanced", example="Demanding")

class Question(BaseModel):
    id: str
    title: str
    category: str
    difficulty: str
    description: str
    core_concepts: List[str]  # Key theoretical points candidate should cover
    hints: List[str]
    time_limit_minutes: int = 15

class ConceptSubmission(BaseModel):
    session_id: str
    question_id: str
    candidate_explanation: str # Text or transcribed speech explanation
    key_points_covered: Optional[List[str]] = Field(default_factory=list)
    time_taken_seconds: Optional[int] = 0

class AnswerEvaluationRequest(BaseModel):
    session_id: str
    question_id: str
    user_answer_text: str
    concept_submission: Optional[ConceptSubmission] = None

class EvaluationReport(BaseModel):
    session_id: str
    overall_score: int # 0 to 100
    category_scores: Dict[str, int] # Conceptual Depth, Theoretical Accuracy, Architectural Design, Technical Communication
    strengths: List[str]
    improvements: List[str]
    matched_key_concepts: List[str]
    missing_key_concepts: List[str]
    model_answer_summary: str
    summary_verdict: str

class TextToSpeechRequest(BaseModel):
    text: str
    voice_id: Optional[str] = "Joanna"

class SpeechToTextResponse(BaseModel):
    transcript: str
    confidence: float
    service_used: str
