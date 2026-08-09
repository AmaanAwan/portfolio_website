# Master Portfolio Project Generator Prompt

Copy and paste this prompt into any AI coding assistant whenever you want to generate a production-ready entry for a new project to add to `src/data/projectsData.js`.

---

```markdown
You are a Lead AI Architect and Full-Stack System Engineer. Generate a comprehensive, high-signal JSON project object for a new portfolio entry.

Output MUST follow this exact schema structure:

{
  id: "unique_project_slug",
  name: "Project Name",
  tagline: "High-impact single line value proposition",
  status: "PROD_LIVE" | "VALIDATED_ACADEMIA" | "ACTIVE" | "ARCHIVED",
  statusLabel: "Production Live" | "Validated in Academia" | "Active Systems" | "Archived Research",
  statusIcon: Radio | Activity | Cpu | Archive,
  
  // CATEGORY 1: Industry / Niche (e.g. Creators Economy, Social Media, Research, Education, Cybersecurity, Public Policy, Enterprise SaaS)
  industryTags: ["Tag1", "Tag2"],

  // CATEGORY 2: Technologies & Stack (e.g. FastAPI, Python, React, TypeScript, Supabase, Postgres, PyTorch, Gemini, Google ADK, DigitalOcean, Docker, Next.js, TensorFlow)
  techTags: ["Tech1", "Tech2", "Tech3"],

  // CATEGORY 3: Techniques & Methodologies (AI, Backend & Infra - e.g. Asyncio.Lock Concurrency, Optimistic Row-Locking, SHA256 HMAC Digests, Contrastive Learning (MNRL), Chunked Mean Pooling, Reciprocal Rank Fusion (RRF), Categorical Encoding, SMOTE Over-sampling, Tenacity Retries)
  techniqueTags: ["Technique1", "Technique2", "Technique3"],

  summary: "1-2 sentence executive overview summarizing the core value.",
  description: "Detailed 3-4 sentence deep dive into the system problem, architectural solution, and operational capabilities.",

  links: {
    github: "https://github.com/...",
    demo: "https://...",
    docs: "https://..."
  },

  highlights: [
    "Key engineering achievement 1 (e.g., solved OAuth race conditions via asyncio.Lock).",
    "Key algorithmic/model achievement 2 (e.g., fine-tuned SPECTER2 bi-encoder yielding 0.9700 Accuracy@1).",
    "Key infra/backend achievement 3 (e.g., transactional scheduling with optimistic row locking)."
  ],

  architecture: {
    title: "High-level architecture title",
    description: "Overview of how data & requests flow through the pipeline.",
    nodes: [
      { title: "Ingestion / Inbound", text: "Step 1 details" },
      { title: "Processing / Pipeline", text: "Step 2 details" },
      { title: "Storage / Models", text: "Step 3 details" },
      { title: "Output / Dispatch", text: "Step 4 details" }
    ]
  },

  metrics: [
    { label: "Metric Name 1", value: "Value", detail: "Short context" },
    { label: "Metric Name 2", value: "Value", detail: "Short context" }
  ],

  tradeoffs: "Specific technical trade-offs and engineering decisions made during development (e.g., why Chunked Mean Pooling was chosen over long-context transformers, or optimistic locks over Redis)."
}

PROJECT TO ANALYZE:
[Insert project name, code snippets, README, or description here]
```
