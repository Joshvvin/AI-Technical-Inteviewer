from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.routers import interview, audio, evaluation, auth

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Full-stack AI Technical Interviewer platform powered by LangChain, ChromaDB, Ollama, AWS Polly, AWS Transcribe, Gmail Auth, and FastAPI."
)

# CORS middleware for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

import os
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

app.include_router(interview.router)
app.include_router(audio.router)
app.include_router(evaluation.router)
app.include_router(auth.router)

# Serve static frontend dist if available (for single-container Docker mode)
frontend_dist = os.path.join(os.path.dirname(__file__), "frontend_dist")
if os.path.exists(frontend_dist):
    app.mount("/assets", StaticFiles(directory=os.path.join(frontend_dist, "assets")), name="assets")

    @app.get("/{full_path:path}")
    async def serve_frontend(full_path: str):
        file_path = os.path.join(frontend_dist, full_path)
        if os.path.exists(file_path) and os.path.isfile(file_path):
            return FileResponse(file_path)
        return FileResponse(os.path.join(frontend_dist, "index.html"))

@app.get("/")
def root():
    return {
        "status": "online",
        "service": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "features": {
            "langchain": "active",
            "chromadb": "active",
            "ollama_host": settings.OLLAMA_HOST,
            "aws_polly": "AWS Polly Neural Engine Enabled",
            "aws_transcribe": "AWS Transcribe STT Enabled"
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
