import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from typing import Optional, Dict, Any

try:
    from recruiter_agent import RecruiterAgent
    import tools
except ImportError:
    from .recruiter_agent import RecruiterAgent
    from . import tools

app = FastAPI(
    title="Google ADK Recruiter Agent API",
    description="Autonomous Recruiter Agent Microservice powered by Google ADK / GenAI SDK & Graph RAG",
    version="2.6.0"
)

# Enable CORS for frontend and Vercel edge deployment
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

agent = RecruiterAgent()

class ChatRequest(BaseModel):
    query: str
    persona: Optional[str] = "Tech Lead"
    history: Optional[list] = []

class JdFitRequest(BaseModel):
    jd_text: str

@app.get("/")
@app.get("/api/health")
def read_root():
    return {
        "status": "online",
        "service": "Google ADK Recruiter Agent Microservice",
        "framework": "Google Agent Development Kit (ADK) & Google GenAI SDK",
        "platform": "Vercel Serverless / GCP Cloud Run",
        "candidate": "Muhammad Amaan",
        "model": agent.default_model,
        "is_live_gemini_active": bool(agent.client)
    }

@app.post("/api/chat")
def chat_endpoint(request: ChatRequest):
    if not request.query.strip():
        raise HTTPException(status_code=400, detail="Query string cannot be empty.")

    response = agent.generate_response(
        request.query,
        persona=request.persona,
        history=request.history
    )
    return response

@app.post("/api/chat/stream")
def chat_stream_endpoint(request: ChatRequest):
    if not request.query.strip():
        raise HTTPException(status_code=400, detail="Query string cannot be empty.")

    def event_stream():
        for chunk in agent.generate_response_stream(
            request.query,
            persona=request.persona,
            history=request.history
        ):
            yield f"data: {chunk}\n\n"
        yield "data: [DONE]\n\n"

    return StreamingResponse(event_stream(), media_type="text/event-stream")

@app.get("/api/graph")
def get_knowledge_graph():
    return agent.rag_engine.data

@app.post("/api/fit-analysis")
def fit_analysis_endpoint(request: JdFitRequest):
    if not request.jd_text.strip():
        raise HTTPException(status_code=400, detail="Job description text cannot be empty.")

    analysis = tools.evaluate_job_description_fit(request.jd_text)
    return analysis

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8080))
    print(f"Starting Google ADK Recruiter Agent server on port {port}...")
    uvicorn.run(app, host="0.0.0.0", port=port)
