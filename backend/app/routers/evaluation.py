from fastapi import APIRouter, Request
from app.models.schemas import AnswerEvaluationRequest, EvaluationReport
from app.services.ml_evaluator import ml_evaluator
from app.services.chromadb_service import chroma_service
from app.services.rate_limiter import llm_rate_limiter

router = APIRouter(prefix="/api/evaluation", tags=["Evaluation"])

@router.post("/submit", response_model=EvaluationReport)
def evaluate_submission(req: AnswerEvaluationRequest, request: Request):
    # Enforce LLM Rate Limiting
    llm_rate_limiter.check_rate_limit(request)

    candidate_text = req.user_answer_text
    if req.concept_submission and req.concept_submission.candidate_explanation:
        candidate_text = req.concept_submission.candidate_explanation

    # Search for question core concepts
    q_matches = chroma_service.search_questions(req.question_id, limit=1)
    core_concepts = q_matches[0].get("core_concepts", [
        "Core execution mechanics",
        "Memory management & concurrency",
        "System trade-offs & scale bottlenecks"
    ]) if q_matches else [
        "GIL lock contention",
        "Threading vs Multiprocessing memory isolation",
        "Asyncio Event Loop coroutines"
    ]

    rubric_text = f"Evaluates theoretical accuracy and conceptual explanation depth for {req.question_id}."

    # Conceptual ML scorecard computation
    eval_metrics = ml_evaluator.compute_conceptual_scorecard(
        candidate_explanation=candidate_text,
        core_concepts=core_concepts,
        rubric_text=rubric_text
    )

    return EvaluationReport(
        session_id=req.session_id,
        overall_score=eval_metrics["overall_score"],
        category_scores=eval_metrics["category_scores"],
        strengths=eval_metrics["strengths"],
        improvements=eval_metrics["improvements"],
        matched_key_concepts=eval_metrics["matched_key_concepts"],
        missing_key_concepts=eval_metrics["missing_key_concepts"],
        model_answer_summary=eval_metrics["model_answer_summary"],
        summary_verdict=eval_metrics["summary_verdict"]
    )
