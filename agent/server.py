import os
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from recruiter_agent import RecruiterAgent
import tools

app = FastAPI(
    title="Google ADK Recruiter Agent API",
    description="Serverless Google Cloud Run API for Amaan's Knowledge Graph & Recruiter AI Agent",
    version="2.5.0"
)

# Enable CORS for frontend integration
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

class JdFitRequest(BaseModel):
    jd_text: str

@app.get("/")
def read_root():
    return {
        "status": "online",
        "service": "Google ADK Recruiter Agent Microservice",
        "framework": "Google Agent Development Kit (ADK)",
        "platform": "GCP Cloud Run / Serverless Functions",
        "candidate": "Muhammad Amaan"
    }

@app.post("/api/chat")
def chat_endpoint(request: ChatRequest):
    if not request.query.strip():
        raise HTTPException(status_code=400, detail="Query string cannot be empty.")
    
    response = agent.generate_response(request.query, persona=request.persona)
    return response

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
    uvicorn.run(app, host="0.0.0.0", port=int(os.getenv("PORT", 8080)))
