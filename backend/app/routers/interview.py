import uuid
from fastapi import APIRouter, HTTPException, Request
from app.models.schemas import InterviewStartRequest, Question
from app.services.question_bank_manager import question_bank_manager
from app.services.langchain_agent import langchain_agent
from app.services.rate_limiter import llm_rate_limiter

router = APIRouter(prefix="/api/interview", tags=["Interview"])

SESSIONS = {}

@router.post("/start")
def start_interview(req: InterviewStartRequest, request: Request):
    # Enforce Rate Limiting
    llm_rate_limiter.check_rate_limit(request)

    session_id = str(uuid.uuid4())
    
    # Retrieve question from dedicated language JSON file (Junior, Mid, Senior, Lead/Staff)
    questions = question_bank_manager.get_questions(req.role, req.experience_level, limit=1)
    
    selected_question = questions[0] if questions else {
        "id": "q_default_1",
        "title": f"{req.role} Conceptual Architecture",
        "category": req.role,
        "difficulty": req.experience_level,
        "description": f"Explain the core theoretical principles and architectural trade-offs for a {req.experience_level} {req.role} position.",
        "core_concepts": ["System Architecture", "Concurrency & Memory Trade-offs"]
    }

    intro = langchain_agent.generate_interview_question_chain(
        req.role, req.experience_level, selected_question.get("category", req.role)
    )

    SESSIONS[session_id] = {
        "id": session_id,
        "config": req.dict(),
        "current_question": selected_question,
        "history": [],
        "created_at": "2026-08-04"
    }

    return {
        "session_id": session_id,
        "interviewer_welcome": f"Hello! Welcome to your AI Technical Conceptual Interview for {req.experience_level} {req.role}. We will explore technical concepts, engine mechanics, and architectural trade-offs.",
        "question": selected_question,
        "system_status": {
            "question_source": f"backend/app/data/questions/",
            "role": req.role,
            "experience_level": req.experience_level,
            "rate_limiter": "active"
        }
    }
