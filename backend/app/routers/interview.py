import uuid
from fastapi import APIRouter, HTTPException, Request
from app.models.schemas import InterviewStartRequest, Question
from app.services.question_bank_manager import question_bank_manager
from app.services.langchain_agent import langchain_agent
from app.services.rate_limiter import llm_rate_limiter

router = APIRouter(prefix="/api/interview", tags=["Interview"])

SESSIONS = {}

PERSONA_WELCOMES = {
    "Balanced & Supportive": (
        "Hello! Welcome to your AI Technical Conceptual Interview for {role}. "
        "Take your time to walk me through your thought process, core principles, and engine mechanics. "
        "Feel free to elaborate on your reasoning!"
    ),
    "Demanding Staff Engineer": (
        "Welcome candidate. I am evaluating your depth for a {role} position. "
        "I expect precise low-level engine details, exact memory boundaries, and zero hand-waving. "
        "Let's see if you meet our Staff Engineer bar."
    ),
    "Fast-Paced System Design": (
        "Welcome! In this fast-paced architectural interview for {role}, "
        "we will focus on high-throughput trade-offs, concurrency bottlenecks, and resilience under high QPS. "
        "Keep your explanations concise, sharp, and focused on system boundaries."
    )
}

@router.post("/start")
def start_interview(req: InterviewStartRequest, request: Request):
    # Enforce Rate Limiting
    llm_rate_limiter.check_rate_limit(request)

    session_id = str(uuid.uuid4())
    persona = req.interviewer_persona or "Balanced & Supportive"
    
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
        role=req.role,
        experience_level=req.experience_level,
        category=selected_question.get("category", req.role),
        persona=persona
    )

    welcome_template = PERSONA_WELCOMES.get(persona, PERSONA_WELCOMES["Balanced & Supportive"])
    formatted_welcome = welcome_template.format(role=f"{req.experience_level} {req.role}")

    SESSIONS[session_id] = {
        "id": session_id,
        "config": req.dict(),
        "current_question": selected_question,
        "persona": persona,
        "chain_intro": intro,
        "history": [],
        "created_at": "2026-08-04"
    }

    return {
        "session_id": session_id,
        "interviewer_welcome": formatted_welcome,
        "persona": persona,
        "question": selected_question,
        "system_status": {
            "question_source": f"backend/app/data/questions/",
            "role": req.role,
            "experience_level": req.experience_level,
            "persona": persona,
            "rate_limiter": "active"
        }
    }
