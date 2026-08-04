# 🤖 AI Technical Interviewer & Conceptual Assessment Engine

[![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Python](https://img.shields.io/badge/Python-3.11-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![LangChain](https://img.shields.io/badge/LangChain-AI-1C3C3C?logo=langchain&logoColor=white)](https://www.langchain.com/)
[![ChromaDB](https://img.shields.io/badge/ChromaDB-Vector_DB-FF6600)](https://www.trychroma.com/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)

An interactive, enterprise-ready **AI Technical Interviewer** platform engineered to conduct real-time conceptual and theoretical technical interviews across **JavaScript, React, Python, TypeScript, and Java**.

Powered by **React 18, TypeScript, Python FastAPI, LangChain, ChromaDB Vector Store, Ollama Local LLMs, AWS Polly Neural TTS, and AWS Transcribe STT**.

---

## 🌟 Key Highlights

- **🎙️ Real-Time Voice & Speech Interaction**: Integrated with **AWS Polly** (Neural Text-to-Speech) for realistic AI interviewer voice responses and **AWS Transcribe** (Speech-to-Text) for candidate verbal explanations.
- **🧠 LangChain & ChromaDB RAG Vector Evaluation**: Evaluates candidate answers using **Dense Vector Embeddings** and **Semantic Negation Detection** (preventing false positives when candidates negate key concepts).
- **📚 390+ Curated Conceptual Question Bank**: Structured across 5 core technology ecosystems (**JavaScript, React, Python, TypeScript, Java**) and 4 Seniority Levels (**Junior, Mid, Senior, Lead / Staff Architect**).
- **🔒 Cryptographic Google OAuth 2.0 Verification**: Server-side token verification against Google's public OAuth certificates with Gmail profile synchronization.
- **⚡ High-Concurrency & Rate Limiting**: Thread-safe Token Bucket Rate Limiter with Redis connection support protecting AI APIs from quota exhaustion.
- **💎 Modern Glassmorphic Dark UI**: Custom glassmorphism design system featuring ambient radial glows, live audio spectrum wave pulses, and candidate performance scorecard charts.

---

## 🏗️ Architecture Overview

```mermaid
graph TD
    A[React TypeScript Glassmorphism UI] -->|Speech / Text Answer| B[Python FastAPI Backend]
    B -->|Cryptographic Verification| C[Google OAuth 2.0 Auth]
    B -->|Text-To-Speech Audio| D[AWS Polly Neural Engine]
    B -->|Speech-To-Text Audio| E[AWS Transcribe Engine]
    B -->|Vector Search & Rubrics| F[ChromaDB Vector Store]
    B -->|Prompt Chains & Evaluation| G[LangChain + Ollama LLM]
    G -->|Dense Similarity & Negation Check| H[Machine Learning Evaluator]
    H -->|Multi-Dimensional Report| I[Interactive Scorecard Output]
```

---

## 📊 Scorecard Dimensions

Each candidate explanation is evaluated across 4 core conceptual dimensions:

1. **Conceptual Depth (35%)**: Evaluates understanding of low-level execution mechanics (e.g. V8 Ignition/TurboFan, CPython GIL, JVM Metaspace, React Fiber Work Loop).
2. **Theoretical Accuracy (30%)**: Checks semantic accuracy against expert vector rubrics with automated negation penalty checks.
3. **Architectural Trade-offs (20%)**: Measures awareness of memory allocation, concurrency boundaries, and high-scale bottlenecks.
4. **Technical Communication (15%)**: Assesses clarity, terminology precision, and structure.

---

## 🚀 Quick Start Guide

### Prerequisites
- Docker & Docker Compose
- (Optional for Local LLM) [Ollama](https://ollama.ai/) with `llama3` or `mistral`

### Launch via Docker Compose
```bash
# Clone the repository
git clone https://github.com/your-username/ai-technical-interviewer.git
cd ai-technical-interviewer

# Build and start all services (Frontend + FastAPI Backend)
docker-compose up --build
```

Access points:
- 🌐 **Frontend Application**: `http://localhost:3000`
- ⚙️ **FastAPI Interactive Swagger Docs**: `http://localhost:8000/docs`

---

## 🛠️ Tech Stack & Dependencies

- **Frontend**: React 18, TypeScript, Vite, Lucide Icons, Glassmorphic CSS.
- **Backend**: Python 3.11, FastAPI, Uvicorn, Pydantic V2.
- **AI / ML**: LangChain, ChromaDB, Scikit-Learn, NumPy, Ollama.
- **Cloud Audio & Auth**: AWS Polly, AWS Transcribe, Boto3, Google OAuth 2.0.
- **Deployment**: Docker, Multi-Stage Builds, Nginx.

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for details.
