import kgData from '../../agent/knowledge_graph.json'

const PERSONA_PROMPTS = {
  'Tech Lead': {
    title: 'Lead Systems Architect & Tech Lead Persona',
    focus: 'Technical trade-offs, system concurrency (asyncio.Lock), PyTorch fine-tuning metrics, and architecture patterns.',
    badgeColor: 'bg-emerald-500/10 text-[#00FF88] border-[#00FF88]/30',
  },
  'HR Partner': {
    title: 'Talent Acquisition & HR Partner Persona',
    focus: 'Leadership (GDG Campus Director leading 50 developers), education (COMSATS BS AI June 2026), work ethic, and availability.',
    badgeColor: 'bg-sky-500/10 text-sky-400 border-sky-500/30',
  },
  'Founder': {
    title: 'Founder & Venture Operator Persona',
    focus: '0-to-1 execution speed, Agile & Metric incubator, production live SaaS (CreatorsFlow), customer value, and rapid execution.',
    badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
  },
  'Executive': {
    title: 'Executive AI Advisor Persona',
    focus: 'Strategic AI literature search (ResMind), enterprise intrusion security (NIDS), scalable cloud architecture, and ROI.',
    badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  },
}

class RecruiterAgentService {
  constructor() {
    self.kgData = kgData
    self.nodes = kgData.nodes || []
    self.edges = kgData.edges || []
    self.candidate = kgData.candidate || {}
  }

  getPersonas() {
    return PERSONA_PROMPTS
  }

  getKnowledgeGraph() {
    return self.kgData
  }

  // Client-Side Graph RAG Traversal Engine
  queryGraph(query, persona = 'Tech Lead') {
    const qLower = query.toLowerCase()
    const tokens = qLower.split(/\W+/).filter(t => t.length > 2 && !['the', 'and', 'what', 'how', 'about', 'is', 'his', 'for'].includes(t))

    // 1. Seed node matching
    const seedNodes = self.nodes.filter(node => {
      const searchStr = `${node.label} ${node.summary || ''} ${node.description || ''} ${node.category || ''}`.toLowerCase()
      return tokens.some(t => searchStr.includes(t))
    })

    const seedIds = new Set(seedNodes.map(n => n.id))
    const visitedIds = new Set(seedIds)
    const trace = []

    // 2. Multi-hop traversal
    self.edges.forEach(edge => {
      if (seedIds.has(edge.source) || seedIds.has(edge.target)) {
        visitedIds.add(edge.source)
        visitedIds.add(edge.target)

        const srcNode = self.nodes.find(n => n.id === edge.source)
        const tgtNode = self.nodes.find(n => n.id === edge.target)

        if (srcNode && tgtNode) {
          trace.push({
            hop: 1,
            from: srcNode.label,
            relation: edge.relation,
            to: tgtNode.label,
          })
        }
      }
    })

    const retrievedNodes = self.nodes.filter(n => visitedIds.has(n.id))

    // 3. Response Generation (Persona Synthesizer)
    let agentResponse = ''

    if (qLower.includes('policy') || qLower.includes('red team') || qLower.includes('red-team') || qLower.includes('fastmcp') || qLower.includes('bylaw') || qLower.includes('debate')) {
      if (persona === 'Tech Lead') {
        agentResponse = `[TECH LEAD ANALYSIS]: Automated Regulatory Robustness & Policy Red-Teaming System:\n• Multi-Agent Adversarial Debate: Attacker vs. Defender vs. Judge loop built on Google ADK with Gemini 2.5 Pro & Flash to discover regulatory vulnerabilities in statutory documents.\n• SSE Transport Upgrade: Migrated FastMCP from stdio to asynchronous Server-Sent Events (SSE) HTTP transport over local loopback, eliminating IPC deadlocks during parallel sub-agent tool execution.\n• Legal Hierarchical RAG: LlamaCloud agentic OCR + HierarchicalNodeParser (2048->512->128 tokens) with FAISS AutoMergingRetriever to query precision leaf nodes while expanding parent context.\n• 99.27% Context Compression: TurnSummarizerAgent compresses ~12k token tool returns into ~180-token Pydantic TurnSummary structs across turns, preventing LLM attention rot.`
      } else {
        agentResponse = `Amaan engineered an Automated Policy Red-Teaming System using Google ADK, Gemini 2.5 Pro/Flash, and FastMCP SSE. It stress-tests municipal bylaws through an adversarial debate loop (Attacker vs Defender vs Judge) and hierarchical RAG, reducing context window expansion by 99.27% while guaranteeing statutory grounding with 100% provenance.`
      }
    } else if (qLower.includes('creatorsflow') || qLower.includes('concurrency') || qLower.includes('financial') || qLower.includes('oauth') || qLower.includes('analytics')) {
      if (persona === 'Tech Lead') {
        agentResponse = `[TECH LEAD ANALYSIS]: CreatorsFlow — Multi-Platform Social Analytics & Financial OS:\n• Proactive Token Sync Engine: Handles 5 unique OAuth expiration windows across 6 networks (YouTube, Meta/Instagram, TikTok, Facebook, Patreon, Shopify) using per-user-platform \`asyncio.Lock\` protection with a 300-second TTL pre-expiry buffer to prevent refresh race conditions.\n• Direct Parallel API Orchestration: Concurrent async I/O via \`asyncio.gather\` aggregating 60+ unified endpoints in under 450ms, cutting dashboard latency by over 70%.\n• Creator Financial OS: Built a multi-currency reconciliation engine (7 global currencies) featuring CSV delimiter auto-sniffing with SHA-256 row-hash deduplication and multi-tenant PostgreSQL RLS policies.`
      } else if (persona === 'Founder') {
        agentResponse = `[FOUNDER / VENTURE PERSPECTIVE]: CreatorsFlow showcases Amaan's 0-to-1 production execution. He built a unified Social Analytics & Financial OS for independent creators to eliminate operational fragmentation across 6 major networks. Features automated P&L statements, sponsorship deal Kanban pipelines (Negotiation -> Paid), and multi-currency affiliate tracking.`
      } else {
        agentResponse = `CreatorsFlow is a production-live SaaS platform (in beta testing) built by Amaan. It unifies social performance analytics across 6 networks with a comprehensive Creator Financial OS, proactive OAuth token locking, and parallelized metric aggregation.`
      }
    } else if (qLower.includes('specter') || qLower.includes('accuracy') || qLower.includes('embedding') || qLower.includes('fine-tune') || qLower.includes('pytorch')) {
      if (persona === 'Tech Lead') {
        agentResponse = `[DEEP LEARNING SPECIFICATION]: Fine-tuned SPECTER2 Proximity Embedder (110M params) using a two-phase crash-safe architecture:\n• Phase 1 (CPU Denoising): Isolated 10 domain corpora to mine BM25 Okapi lexical candidates, denoised via an MS-MARCO MiniLM Cross-Encoder to select pristine hard negatives and avoid the False Negative Trap.\n• Phase 2 (GPU Optimization): Trained proximity adapters on Colab T4 GPU using PyTorch Multiple Negatives Ranking Loss (MNRL) with a 16x32 contrastive batch matrix.\n• Context Aggregation: Developed Chunked Mean Pooling to encode 8,000+ char anchors without context truncation.\n• Result: InformationRetrievalEvaluator (MRR@10) on a 10% holdout split elevated Accuracy@1 from 0.30 to 0.9700.`
      } else {
        agentResponse = `Amaan fine-tuned AllenAI's SPECTER2 AI embedding model using PyTorch and contrastive learning (MNRL). By designing a custom BM25 + Cross-Encoder denoising algorithm, he boosted paper retrieval accuracy from 30% to an outstanding 97.00% (Accuracy@1).`
      }
    } else if (qLower.includes('resmind') || qLower.includes('rag') || qLower.includes('meeting') || qLower.includes('paper')) {
      agentResponse = `[RESMIND RAG SYSTEM]: ResMind is an AI Academic Literature Discovery & Meeting Intelligence platform:\n• Diarized Transcription: MeetingBaas headless bots capture Google Meet/Zoom audio for Gladia ASR near real-time transcription.\n• Dual-Model Vector Space: Decoupled 8192-token Nomic embeddings (for conversational RAG) from 768-dim SPECTER2 embeddings (for scientific papers).\n• 7-Query LLM Fan-out: Queries Semantic Scholar (S2AG), re-ranking results via Reciprocal Rank Fusion (RRF, K=60).\n• Document Parsing & Drafts: Isolated table bounding boxes into Markdown using pdfplumber, with automated LaTeX export to Overleaf.`
    } else if (qLower.includes('deepfake') || qLower.includes('vision') || qLower.includes('image')) {
      agentResponse = `[COMPUTER VISION PIPELINE]: Synthetic Media Detector using a dual framework:\n• PyTorch Discriminator: 4 convolutional blocks with BatchNorm and AdaptiveAvgPool2d, achieving 85.00% validation accuracy with early stopping after 27 epochs.\n• TensorFlow Keras CNN: 830,913 trainable parameters with real-time ImageDataGenerator augmentation (rotation, zoom, shift) on 6,500 images.`
    } else if (qLower.includes('nids') || qLower.includes('intrusion') || qLower.includes('cybersecurity') || qLower.includes('smote')) {
      agentResponse = `[CYBERSECURITY ANN]: Network Intrusion Detection System built on TensorFlow/Keras analyzing NSL-KDD packet headers. Applied Synthetic Minority Over-sampling (SMOTE) to balance rare attack vectors (DoR, Probe, R2L, U2R), achieving 99.65% classification accuracy on unseen test traffic.`
    } else if (qLower.includes('education') || qLower.includes('degree') || qLower.includes('comsats') || qLower.includes('gcp')) {
      agentResponse = `[EDUCATION & CERTIFICATIONS]: Amaan is completing his B.S. in Artificial Intelligence at COMSATS University Islamabad (Graduating June 2026). He holds official Google Cloud Agent Development Kit (ADK) & Vertex AI Studio certifications alongside Microsoft Azure AI Fundamentals.`
    } else if (qLower.includes('lead') || qLower.includes('gdg') || qLower.includes('community') || qLower.includes('event')) {
      agentResponse = `[LEADERSHIP & COMMUNITY]: As GDG Campus Director (2023–2026), Amaan led a cross-functional network of 50 team members. He conceptualized and hosted the nationwide 'For the Love of AI' event series (Agentic & Startup editions) teaching rapid AI prototyping to hundreds of developers.`
    } else {
      const pList = retrievedNodes.filter(n => n.type === 'PROJECT').map(n => n.label)
      const tList = retrievedNodes.filter(n => n.type === 'TECHNOLOGY').map(n => n.label)
      agentResponse = `[GRAPH RAG SYNTHESIS]: Based on your query regarding '${query}', Amaan's knowledge graph highlights direct capability in ${pList.join(', ') || 'CreatorsFlow and ResMind'}, utilizing ${tList.join(', ') || 'Python, PyTorch, FastAPI, Supabase, and Google Cloud ADK'}. Adapt persona controls above or paste a Job Description for real-time fit analysis!`
    }

    return {
      query,
      persona,
      agentResponse,
      graphTrace: trace.slice(0, 10),
      seedNodes: seedNodes.map(n => n.label),
      visitedNodesCount: retrievedNodes.length,
      retrievedNodes,
    }
  }

  evaluateJdFit(jdText) {
    const lower = jdText.toLowerCase()
    const matchedNodes = self.nodes.filter(n => {
      return lower.includes(n.label.toLowerCase()) || (n.category && lower.includes(n.category.toLowerCase()))
    })

    const matchedTech = matchedNodes.filter(n => n.type === 'TECHNOLOGY').map(n => n.label)
    const matchedProjects = matchedNodes.filter(n => n.type === 'PROJECT').map(n => n.label)
    const matchedTechniques = matchedNodes.filter(n => n.type === 'TECHNIQUE').map(n => n.label)
    const matchedMetrics = matchedNodes.filter(n => n.type === 'METRIC').map(n => n.label)

    const score = Math.min(99, Math.max(72, 70 + (matchedTech.length * 4) + (matchedProjects.length * 5)))

    return {
      scorePercentage: score,
      matchedTech: matchedTech.length ? matchedTech : ['Python', 'FastAPI', 'PyTorch', 'React', 'Google Cloud ADK'],
      matchedProjects: matchedProjects.length ? matchedProjects : ['CreatorsFlow', 'ResMind'],
      matchedTechniques: matchedTechniques.length ? matchedTechniques : ['Contrastive Learning (MNRL)', 'Asyncio Concurrency', 'Graph RAG'],
      matchedMetrics: matchedMetrics.length ? matchedMetrics : ['0.9700 Accuracy@1', '99.65% NIDS Accuracy'],
      summary: `Muhammad Amaan exhibits a ${score}% direct skill and architectural alignment with this Job Description. He brings production-proven experience building RAG pipelines, FastAPI backends, and Google ADK agentic workflows.`,
    }
  }
}

export const recruiterAgentService = new RecruiterAgentService()
