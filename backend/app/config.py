import os

class Settings:
    PROJECT_NAME: str = "AI Technical Interviewer API"
    VERSION: str = "1.0.0"
    
    # Ollama Configuration
    OLLAMA_HOST: str = os.getenv("OLLAMA_HOST", "http://localhost:11434")
    OLLAMA_MODEL: str = os.getenv("OLLAMA_MODEL", "llama3")
    
    # ChromaDB Configuration
    CHROMADB_DIR: str = os.getenv("CHROMADB_DIR", "./chroma_db")
    
    # AWS Configuration (AWS Polly TTS & AWS Transcribe STT)
    AWS_REGION: str = os.getenv("AWS_REGION", "us-east-1")
    AWS_ACCESS_KEY_ID: str = os.getenv("AWS_ACCESS_KEY_ID", "")
    AWS_SECRET_ACCESS_KEY: str = os.getenv("AWS_SECRET_ACCESS_KEY", "")
    AWS_POLLY_VOICE: str = os.getenv("AWS_POLLY_VOICE", "Joanna")  # Joanna, Matthew, Stephen
    
    # App Mode & Rate Limiting
    LLM_RATE_LIMIT_REQUESTS: int = int(os.getenv("LLM_RATE_LIMIT_REQUESTS", "10"))
    LLM_RATE_LIMIT_WINDOW_SECONDS: int = int(os.getenv("LLM_RATE_LIMIT_WINDOW_SECONDS", "60"))
    MOCK_AWS_FALLBACK: bool = os.getenv("MOCK_AWS_FALLBACK", "true").lower() == "true"
    MOCK_OLLAMA_FALLBACK: bool = os.getenv("MOCK_OLLAMA_FALLBACK", "true").lower() == "true"

settings = Settings()
