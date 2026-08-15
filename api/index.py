import os
import sys

# Ensure agent directory is in Python path for Vercel serverless execution
current_dir = os.path.dirname(os.path.abspath(__file__))
parent_dir = os.path.dirname(current_dir)
agent_dir = os.path.join(parent_dir, "agent")

for path in [current_dir, parent_dir, agent_dir]:
    if path not in sys.path:
        sys.path.insert(0, path)

from agent.server import app

# Export the FastAPI app instance for Vercel Python Serverless
# Vercel automatically routes /api/* requests to this ASGI application
