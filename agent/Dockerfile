# Dockerfile for GCP Cloud Run / Serverless Deployment
FROM python:3.11-slim

WORKDIR /app

# Copy requirements and install
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy agent application code
COPY . .

# Expose port 8080 (Cloud Run default)
EXPOSE 8080

# Run FastAPI app with uvicorn
CMD ["uvicorn", "server:app", "--host", "0.0.0.0", "--port", "8080"]
