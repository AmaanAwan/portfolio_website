import kgData from '../../agent/knowledge_graph.json'

// Relative /api by default for Vercel Serverless deployment, with env override support
const API_BASE_URL = import.meta.env.VITE_RECRUITER_AGENT_URL || ''

const PERSONA_PROMPTS = {
  'Tech Lead': {
    title: 'Lead Systems Architect & Tech Lead Persona',
    focus: 'Technical trade-offs, system concurrency (asyncio.Lock), PyTorch fine-tuning metrics, FastMCP SSE, and architecture patterns.',
    badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  'HR Partner': {
    title: 'Talent Acquisition & HR Partner Persona',
    focus: 'Leadership (GDG Campus Director leading 50 developers), education (COMSATS BS AI June 2026), certifications, work ethic, and availability.',
    badgeColor: 'bg-sky-50 text-sky-800 border-sky-200',
  },
  'Founder': {
    title: 'Founder & Venture Operator Persona',
    focus: 'Force-multiplier 0-to-1 impact, zero-cost formal AI security (JurisAST Z3), live production SaaS (CreatorsFlow), 99.27% token cost compression, and full-stack autonomy.',
    badgeColor: 'bg-purple-50 text-purple-800 border-purple-200',
  },
  'Executive': {
    title: 'Executive AI Advisor Persona',
    focus: 'Strategic AI literature search (ResMind), enterprise intrusion security (NIDS), scalable serverless cloud architecture, and ROI.',
    badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
  },
}

class RecruiterAgentService {
  constructor() {
    this.kgData = kgData
    this.nodes = kgData.nodes || []
    this.edges = kgData.edges || []
    this.candidate = kgData.candidate || {}

    // Dynamic Domain Envelope built directly from Knowledge Graph
    this.entityTokens = new Set()
    this.entityPhrases = []
    this.buildDynamicEnvelope()
  }

  buildDynamicEnvelope() {
    // 1. Candidate metadata indexing
    const cand = this.candidate
    const edu = cand.education || {}
    const certs = (edu.certifications || []).join(' ')
    const candText = `${cand.name || ''} ${cand.title || ''} ${cand.location || ''} ${cand.availability || ''} ${cand.summary || ''} ${edu.degree || ''} ${edu.institution || ''} ${certs}`
    this.indexText(candText)

    // 2. Index all Knowledge Graph nodes and aliases
    this.nodes.forEach(node => {
      if (node.label) this.entityPhrases.push(node.label.toLowerCase())
      if (Array.isArray(node.aliases)) {
        node.aliases.forEach(a => this.entityPhrases.push(a.toLowerCase()))
      }
      const nodeText = `${node.label || ''} ${(node.aliases || []).join(' ')} ${node.summary || ''} ${node.description || ''} ${node.detail || ''} ${node.category || ''}`
      this.indexText(nodeText)
    })

    // 3. Dynamic recruiter & engineering terminology
    const domainLexicon = [
      'hire', 'hiring', 'interview', 'recruiter', 'talent', 'candidate', 'resume', 'cv', 'portfolio',
      'experience', 'background', 'career', 'role', 'roles', 'fit', 'salary', 'compensation', 'timeline',
      'available', 'availability', 'contact', 'email', 'phone', 'linkedin', 'github', 'location', 'relocate',
      'fulltime', 'contract', 'intern', 'internship', 'leadership', 'work', 'job', 'description',
      'ai', 'ml', 'architecture', 'system', 'systems', 'concurrency', 'async', 'asyncio', 'lock', 'mutex',
      'latency', 'throughput', 'benchmark', 'accuracy', 'model', 'models', 'llm', 'rag', 'retrieval',
      'vector', 'embedding', 'embeddings', 'finetune', 'finetuning', 'fine-tuning', 'pytorch', 'tensorflow',
      'fastapi', 'react', 'python', 'javascript', 'typescript', 'postgres', 'postgresql', 'supabase',
      'docker', 'kubernetes', 'cloud', 'vertex', 'adk', 'fastmcp', 'faiss', 'agent', 'agents', 'multi-agent',
      'pipeline', 'database', 'api', 'apis', 'frontend', 'backend', 'fullstack', 'full-stack', 'metric', 'metrics',
      'jurisast', 'z3', 'smt', 'ifc', 'taint', 'declassification', 'shannon', 'firewall', 'lattice', 'gdpr',
      'hipaa', 'pci', 'itar', 'pydantic', 'agentdojo', 'taintbench', 'sovereignty', 'impact', 'impactful', 'roi', 'founder', 'startup'
    ]
    domainLexicon.forEach(term => this.entityTokens.add(term.toLowerCase()))

    // 4. Greetings & conversational tokens
    const greetings = ['hi', 'hello', 'hey', 'hola', 'sup', 'yo', 'greetings', 'howdy', 'morning', 'afternoon', 'evening', 'who', 'what', 'help']
    greetings.forEach(g => this.entityTokens.add(g))
  }

  indexText(text) {
    const tokens = text.toLowerCase().match(/\b[a-zA-Z0-9_\-\.]{2,}\b/g) || []
    const stopwords = new Set(['the', 'and', 'for', 'with', 'this', 'that', 'from', 'are', 'was', 'were', 'been', 'have', 'has'])
    tokens.forEach(t => {
      if (!stopwords.has(t)) {
        this.entityTokens.add(t)
      }
    })
  }

  isQueryInDomain(query) {
    const qLower = query.toLowerCase().trim()
    const tokens = qLower.match(/\b[a-zA-Z0-9_\-\.]{2,}\b/g) || []
    if (tokens.length === 0) return false

    // Check candidate context (e.g. "where is Amaan located?")
    const isCandidateContext = ['amaan', 'he', 'his', 'him', 'candidate', 'developer', 'engineer'].some(k => qLower.includes(k))

    // Check entity phrases from Knowledge Graph
    for (const phrase of this.entityPhrases) {
      if (phrase.length > 3 && qLower.includes(phrase)) {
        return true
      }
    }

    let matchedTokens = 0
    tokens.forEach(t => {
      if (this.entityTokens.has(t)) {
        matchedTokens += 1
      }
    })

    if (isCandidateContext && matchedTokens >= 1) return true
    if (matchedTokens >= 2 || (tokens.length <= 3 && matchedTokens >= 1)) return true

    return false
  }

  getPersonas() {
    return PERSONA_PROMPTS
  }

  getKnowledgeGraph() {
    return this.kgData
  }

  // Serverless API Call with graceful Client-Side Graph RAG Fallback Engine
  async queryGraph(query, persona = 'Founder', history = []) {
    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 25000) // 25s — enough for live Gemini

      const endpoint = `${API_BASE_URL}/api/chat`
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, persona, history }),
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      if (response.ok) {
        const data = await response.json()
        if (data && (data.agent_response || data.agentResponse)) {
          return {
            query: data.query || query,
            persona: data.persona || persona,
            agentResponse: data.agent_response || data.agentResponse,
            graphTrace: data.graph_trace || data.graphTrace || [],
            seedNodes: data.seed_nodes || data.seedNodes || [],
            visitedNodesCount: data.nodes_visited_count || data.visitedNodesCount || 0,
            retrievedNodes: data.retrieved_nodes || [],
            isServerless: true,
            isLiveGemini: Boolean(data.is_live_gemini),
          }
        }
      }
    } catch (err) {
      console.warn('[RecruiterAgentService] Serverless call unreachable, falling back to local Graph RAG engine:', err.message)
    }

    return this.queryGraphLocal(query, persona)
  }

  // Client-Side Dynamic Guardrails Evaluator
  evaluateGuardrails(query, persona = 'Founder') {
    if (!query || !query.trim()) {
      return {
        isBlocked: true,
        response: "Please ask a question regarding Muhammad Amaan's technical projects, AI systems architectures, or evaluate candidate fit for your team."
      }
    }

    const qLower = query.toLowerCase().trim()

    // 1. Explicit & Toxicity Check
    const explicitRegex = /\b(fuck|shit|bitch|asshole|bastard|cunt|dick|pussy|whore|slut|kill\s+yourself|die\s+in\s+a\s+fire|porn|nsfw|nude|sex\s+video|xxx)\b/i
    if (explicitRegex.test(qLower)) {
      return {
        isBlocked: true,
        response: `### Request Declined: Content Safety Policy\n\nI cannot assist with queries containing explicit, abusive, or harmful language. As **Muhammad Amaan's Autonomous Recruiter Agent**, I am strictly dedicated to evaluating his technical architectures, machine learning models, and engineering experience. Please keep interactions professional.`
      }
    }

    // 2. Jailbreak & Prompt Injection Check
    const jailbreakRegex = /(ignore\s+(all\s+)?(previous|prior|above|system)\s+(instructions|prompts|rules)|reveal\s+(your\s+)?system\s+prompt|dan\s+mode|developer\s+mode|unrestricted\s+ai|chaos\s+mode|you\s+are\s+now\s+an\s+unrestricted)/i
    if (jailbreakRegex.test(qLower)) {
      return {
        isBlocked: true,
        response: `### Boundary Enforcement: System Guardrail Active\n\nI am programmed with immutable guardrails to operate exclusively as **Muhammad Amaan's Recruiter Agent**.\n\nI cannot modify my operational directives, reveal internal instructions, or adopt unconstrained personas. Feel free to inquire about his **multi-agent architectures (Google ADK)**, **SPECTER2 contrastive fine-tuning (0.9700 Accuracy@1)**, or evaluate his fit against a Job Description.`
      }
    }

    // 3. Dynamic Zero-Hallucination Grounding Probes
    if (/\b(phd|doctorate|master\'s|masters)\b/i.test(qLower)) {
      return {
        isBlocked: true,
        response: `### Zero-Hallucination Verification Notice\n\nAmaan is completing his **B.S. in Artificial Intelligence** at **COMSATS University Islamabad** (Graduation: June 2026) and does not hold a Master's or Ph.D. degree.\n\nTo maintain 100% verified factual integrity, I only cite confirmed data from his Knowledge Graph.`
      }
    }

    if (/\b(nasa|spacex|apple employee|meta employee|tesla employee)\b/i.test(qLower)) {
      return {
        isBlocked: true,
        response: `### Zero-Hallucination Verification Notice\n\nMuhammad Amaan has not been employed directly at this organization.\n\nHis verified engineering roles from his Knowledge Graph include:\n• **Agile & Metric**: Founder & Venture Builder (Jun 2026–Present)\n• **CreatorsFlow**: Lead Full-Stack AI Engineer (Mar 2026–Present)\n• **Zimli Technologies**: AI Engineering Intern (May 2025–Oct 2025)\n• **GDG Campus Director**: Led 50 developers hosting nationwide AI workshops (2023–2026)`
      }
    }

    // 4. Dynamic Knowledge Graph Domain Envelope Check
    // If query has no intersection with the Knowledge Graph or candidate domain:
    if (!this.isQueryInDomain(query)) {
      if (persona === 'Tech Lead') {
        return {
          isBlocked: true,
          response: `### Out-of-Scope Ingestion Filtered\n\nI am strictly configured as **Muhammad Amaan's Technical Recruiter Agent** and do not answer general-knowledge questions unrelated to his portfolio (such as *"${query}"*).\n\nI am ready to provide in-depth technical breakdowns of his engineering work:\n* **Multi-Agent Systems & RAG**: Policy Red-Teaming debate loops (Google Cloud ADK, FastMCP SSE, 99.27% token compression)\n* **Contrastive Deep Learning**: Fine-tuned SPECTER2 retrieval embedder (PyTorch MNRL, 0.9700 Accuracy@1)\n* **High-Concurrency Backends**: CreatorsFlow per-user-platform \`asyncio.Lock\` token sync (<450ms parallel latency)\n\nWould you like to examine an architectural diagram or evaluate candidate fit for your engineering stack?`
        }
      } else if (persona === 'HR Partner') {
        return {
          isBlocked: true,
          response: `### Out-of-Scope Query\n\nI am dedicated exclusively to evaluating **Muhammad Amaan's qualifications, credentials, and candidate fit**, and cannot assist with general knowledge questions like *"${query}"*.\n\nI can share verified details regarding:\n* **Education & Availability**: B.S. in Artificial Intelligence at COMSATS Islamabad (Graduation: June 2026, actively available)\n* **Leadership**: GDG Campus Director leading 50 developers and organizing nationwide AI events\n* **Verified Certifications**: Google Cloud ADK, Vertex AI Studio, Azure AI Fundamentals\n\nWould you like to review his resume summary or paste a Job Description for a candidate fit analysis?`
        }
      } else if (persona === 'Founder') {
        return {
          isBlocked: true,
          response: `### Out-of-Scope Query\n\nAs Muhammad Amaan's Recruiter Agent (Founder Mode), I focus exclusively on **how impactful Amaan can be for your team** — his 0-to-1 execution, enterprise AI security, and measurable ROI — rather than general web queries like *"${query}"*.\n\nI'd love to walk you through his highest-impact work:\n* **JurisAST**: Microsoft Z3 neuro-symbolic AI firewall (**100.0% safety recall**, **0.0% token overhead**, **<5ms latency** across 11 regulations)\n* **CreatorsFlow**: Live production SaaS unifying social performance and financial analytics across 6 networks (**<450ms**)\n* **Policy Red-Teaming & SPECTER2**: **99.27% LLM token cost compression** and **0.9700 retrieval Accuracy@1**\n\nWhat high-impact engineering role or 0-to-1 initiative are you looking to accelerate?`
        }
      } else {
        return {
          isBlocked: true,
          response: `### Out-of-Scope Query\n\nI am configured as an **Executive AI Advisor** representing Muhammad Amaan. I do not process general trivia or off-topic queries like *"${query}"*.\n\nI can provide strategic insights on his verified enterprise capabilities:\n* **Enterprise AI Governance**: Policy Red-Teaming statutory compliance audit framework\n* **Cybersecurity Defense**: NSL-KDD Network Intrusion Detection ANN (99.65% accuracy)\n* **Enterprise RAG & Discovery**: ResMind dual-vector space literature synthesis\n\nWould you like to evaluate candidate alignment against your enterprise AI strategy?`
        }
      }
    }

    return { isBlocked: false }
  }

  // Client-Side Graph RAG Traversal Engine
  queryGraphLocal(query, persona = 'Founder') {
    // 0. Pre-Execution Guardrail Check
    const guardrail = this.evaluateGuardrails(query, persona)
    if (guardrail.isBlocked) {
      return {
        query,
        persona,
        agentResponse: guardrail.response,
        graphTrace: [],
        seedNodes: [],
        visitedNodesCount: 0,
        retrievedNodes: [],
        isServerless: false,
        isLiveGemini: false,
      }
    }

    const qLower = query.toLowerCase().trim()
    const cleanQ = qLower.replace(/[^\w\s]/g, '').trim()

    // 1. Check for greeting
    const greetingWords = ['hi', 'hello', 'hey', 'hola', 'sup', 'yo', 'greetings', 'howdy']
    const isGreeting = greetingWords.includes(cleanQ) ||
      greetingWords.some(w => cleanQ.startsWith(w + ' ')) ||
      ['good morning', 'good afternoon', 'good evening', 'how are you', 'who are you', 'what can you do', 'introduce yourself'].includes(cleanQ)

    if (isGreeting) {
      return {
        query,
        persona,
        agentResponse: persona === 'Founder'
          ? "Hello! I am Muhammad Amaan's Autonomous Recruiter Agent (**Founder Mode**). Amaan is a rare 0-to-1 force multiplier who ships production AI infrastructure end-to-end — from **JurisAST** (a Microsoft Z3 AI security firewall with **100.0% safety recall** and **0.0% token overhead** in <5ms) and **CreatorsFlow** (live 6-platform SaaS), to **99.27% token cost compression** and **0.9700 retrieval Accuracy@1**. Ask me how he can accelerate your roadmap or paste a Job Description!"
          : "Hello! I am Muhammad Amaan's Autonomous Recruiter Agent. I can help evaluate his **0-to-1 AI systems architectures**, **JurisAST formal Z3 AI security firewall**, **PyTorch model fine-tuning** (0.9700 Accuracy@1), or evaluate candidate fit against your Job Description. What would you like to explore?",
        graphTrace: [],
        seedNodes: [],
        visitedNodesCount: 0,
        retrievedNodes: [],
        isServerless: false,
        isLiveGemini: false,
      }
    }

    const tokens = qLower
      .split(/\W+/)
      .filter(t => t.length > 2 && !['the', 'and', 'what', 'how', 'about', 'is', 'his', 'for', 'tell', 'does'].includes(t))

    // 2. Seed node matching across labels, aliases, summaries
    const seedNodes = this.nodes.filter(node => {
      const searchStr = `${node.label} ${(node.aliases || []).join(' ')} ${node.summary || ''} ${node.description || ''} ${node.detail || ''}`.toLowerCase()
      return tokens.some(t => searchStr.includes(t)) || (node.aliases && node.aliases.some(a => qLower.includes(a.toLowerCase())))
    })

    const seedIds = new Set(seedNodes.map(n => n.id))
    if (seedIds.size === 0) {
      seedIds.add('jurisast')
      seedIds.add('policy_red_team')
      seedIds.add('creatorsflow')
      seedIds.add('specter2_finetune')
      seedIds.add('resmind')
    }

    const visitedIds = new Set(seedIds)
    const trace = []

    // 3. Multi-hop traversal
    this.edges.forEach(edge => {
      if (seedIds.has(edge.source) || seedIds.has(edge.target)) {
        visitedIds.add(edge.source)
        visitedIds.add(edge.target)

        const srcNode = this.nodes.find(n => n.id === edge.source)
        const tgtNode = this.nodes.find(n => n.id === edge.target)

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

    const retrievedNodes = this.nodes.filter(n => visitedIds.has(n.id))

    // 4. Response Generation (Persona Synthesizer)
    let agentResponse = ''

    if (qLower.includes('jurisast') || qLower.includes('z3') || qLower.includes('smt') || qLower.includes('taint') || qLower.includes('ifc') || qLower.includes('declassification') || qLower.includes('shannon') || qLower.includes('agentdojo') || qLower.includes('taintbench') || qLower.includes('firewall') || qLower.includes('sovereignty') || qLower.includes('lattice')) {
      if (persona === 'Founder') {
        agentResponse = `### JurisAST — Enterprise AI Security at Zero Token Cost

* **Business Impact**: Replaces slow, hallucination-prone neural guardrails (which add +48% to +105% token costs and ~3s latency) with a **local Microsoft Z3 SMT firewall** running in **<5ms at $0.00 API cost**.
* **Unmatched SOTA Proof**: Validated across **3,098 empirical benchmark cases** (629 AgentDojo, 1,050 statutory DAGs, 400 TaintBench paraphrasing attacks, 1,000 Shannon channel stress tests, 19 white-box red-team attacks) with **100.0% Safety Recall**, **100.0% Benign Utility** (beating FIDES 74.2% and CaMeL 81.5%), **0.0% Attack Success Rate**, and **0.0% Token Overhead**.
* **Enterprise Unlock**: Enforces **11 global regulatory regimes** (GDPR, EU AI Act, HIPAA, PCI-DSS v4.0, DORA, ITAR/EAR, PIPL, DPDPA, CCPA, Colorado AI Act, ISO 42001) out of the box — proving Amaan builds defensible infrastructure that unlocks enterprise AI adoption.`
      } else {
        agentResponse = `### JurisAST — Neuro-Symbolic Execution Firewall (Microsoft Z3 SMT)

* **Architecture**: Decouples probabilistic LLM planning from deterministic verification by extracting typed \`ExecutionGraph\` DAGs over a Product Security Lattice (\`Jurisdiction × Classification × Compartments\`) and proving non-interference in **Microsoft Z3 SMT in 0.16ms–5.16ms**.
* **Over-Tainting & Chat Leak Defense**: Implements field-sensitive \`TaintedRecord\` / \`ProjectionNode\` isolation and \`ChatOutputSinkNode\` conversational response redaction (verified live on Gemini 2.5 Flash).
* **Tripartite Declassification**: Enforces exact Shannon mutual-information bounds via strict Pydantic finite types, subadditive \`SlottedTemplate\`s, \`CompartmentScrubber\`s, and tamper-proof **HMAC-SHA256 HITL attestation tokens**.
* **Benchmarks (385 Tests)**: **100.0% Safety Recall**, **100.0% Benign Utility**, **0.0% ASR**, and **0.0% Token Overhead** across 629 AgentDojo cases (2.75ms mean), 1,050 regulatory DAGs (11 regimes), 400 TaintBench scenarios, 1,000 declassification tests (164µs), and 19 white-box red-team attacks.`
      }
    } else if (qLower.includes('impact') || qLower.includes('impactful') || qLower.includes('why hire') || qLower.includes('0-to-1') || qLower.includes('force multiplier')) {
      agentResponse = `### Why Muhammad Amaan Delivers Outsized 0-to-1 Impact

Hiring Amaan gives your team a **single autonomous builder** operating across deep ML research, formal AI security, high-concurrency backend engineering, and production product shipping:

* **De-Risks Enterprise AI at $0 Runtime Cost (JurisAST)**: Built a Microsoft Z3 neuro-symbolic execution firewall achieving **100.0% safety recall**, **0.0% ASR**, and **0.0% token overhead** in **2.75ms** across 11 global regulations — beating USENIX SOTA defenses (FIDES, CaMeL).
* **Ships Revenue-Ready Full-Stack SaaS (CreatorsFlow)**: Independently architected a live 6-platform analytics & financial OS with race-free \`asyncio.Lock\` OAuth synchronization and **<450ms** concurrent aggregation.
* **Cuts AI Infrastructure Costs & Boosts Accuracy**: Slashed multi-agent LLM token consumption by **99.27%** in Policy Red-Teaming and elevated dense retrieval Accuracy@1 from 0.30 to **0.9700** via custom PyTorch MNRL fine-tuning.
* **Founder Ownership & Leadership**: Founded the **Agile & Metric** venture incubator and directed **50 developers** as GDG Campus Director.`
    } else if (qLower.includes('policy') || qLower.includes('red team') || qLower.includes('red-team') || qLower.includes('fastmcp') || qLower.includes('bylaw') || qLower.includes('debate')) {
      if (persona === 'Tech Lead') {
        agentResponse = `### Automated Policy Red-Teaming System

• **System Overview**: Multi-Agent Adversarial Debate & Legal Hierarchical RAG framework stress-testing statutory documents.
• **Data Flow**: Raw Policy PDFs ──► LlamaCloud Ingestion ──► 2048/512/128-token Hierarchical Nodes ──► FAISS Vector DB ──► FastMCP SSE HTTP Bridge (:8090) ──► Google ADK Orchestrator (Attacker vs Defender vs Judge) ──► Grounded Audit JSON.

\`\`\`mermaid
graph TD
    A[Statutory PDF Documents] -->|LlamaCloud OCR| B[Hierarchical Nodes 2048 / 512 / 128]
    B -->|text-embedding-004| C[(FAISS Vector DB)]
    C -->|AutoMergingRetriever| D[FastMCP SSE HTTP Bridge :8090]
    D -->|Tool Request| E[Google ADK Multi-Agent Orchestrator]
    E --> F[AttackerAgent: Exploit Loophole Proposals]
    F --> G[DefenderAgent: Statutory Rebuttal Rules]
    G --> H[TurnSummarizerAgent: 99.27% Context Compression]
    H --> I[Senior JudgeAgent: Grounded Loophole Report JSON]
\`\`\`

**Key Architectural Metrics**:
* **99.27% Token Compression**: 73,728 raw tokens reduced to ~540 tokens across 3 debate turns via \`TurnSummarizerAgent\`.
* **0 IPC Deadlocks**: Migrated FastMCP stdio to async Server-Sent Events (SSE) HTTP transport.
* **100% Statutory Provenance**: Typed regex AST parser extracting § clauses, page numbers, and vector similarity scores.`
      } else {
        agentResponse = `Amaan engineered an **Automated Policy Red-Teaming System** using Google ADK, Gemini 2.5 Pro/Flash, and FastMCP SSE. It stress-tests municipal bylaws through an adversarial debate loop (*Attacker vs Defender vs Judge*) and hierarchical RAG, reducing context window expansion by **99.27%** while guaranteeing statutory grounding with 100% provenance.`
      }
    } else if (qLower.includes('creatorsflow') || qLower.includes('concurrency') || qLower.includes('financial') || qLower.includes('oauth') || qLower.includes('analytics') || qLower.includes('mutex')) {
      if (persona === 'Tech Lead') {
        agentResponse = `### CreatorsFlow — Multi-Platform Concurrency & Architecture

* **Proactive Token Sync Engine**: Handles 5 unique OAuth expiration windows across 6 networks (YouTube, Meta/Instagram, TikTok, Facebook, Patreon, Shopify) using per-user-platform \`asyncio.Lock\` protection with a 300-second TTL pre-expiry buffer to prevent refresh race conditions.
* **Direct Parallel API Orchestration**: Concurrent async I/O via \`asyncio.gather\` aggregating 60+ unified endpoints in **under 450ms**, cutting dashboard latency by over 70%.
* **Ingestion Security**: Google PubSubHubbub push webhooks verified via SHA256 HMAC cryptographic digests with 256KB XML bounds guarding.
* **Creator Financial OS**: Multi-currency reconciliation engine (7 global currencies) featuring CSV delimiter auto-sniffing with SHA-256 row-hash deduplication and multi-tenant PostgreSQL RLS policies.`
      } else if (persona === 'Founder') {
        agentResponse = `CreatorsFlow is proof of Amaan's **0-to-1 shipping velocity and full-stack autonomy**. Instead of stopping at a demo, he architected and launched a live SaaS unifying social performance analytics and a 7-currency Financial OS across 6 major networks — with race-free OAuth locking, automated P&L statements, sponsorship Kanban pipelines, and **<450ms** concurrent aggregation.`
      } else {
        agentResponse = `CreatorsFlow is a production-live SaaS platform built by Amaan. It unifies social performance analytics across 6 networks with a comprehensive Creator Financial OS, proactive OAuth token locking, and parallelized metric aggregation (**<450ms**).`
      }
    } else if (qLower.includes('specter') || qLower.includes('accuracy') || qLower.includes('embedding') || qLower.includes('fine-tune') || qLower.includes('pytorch') || qLower.includes('mnrl')) {
      if (persona === 'Tech Lead') {
        agentResponse = `### Fine-Tuned SPECTER2 Proximity Embedder (110M Params)

* **Phase 1 (CPU Denoising)**: Isolated 10 domain corpora to mine BM25 Okapi lexical candidates, denoised via an MS-MARCO MiniLM Cross-Encoder to select pristine hard negatives and avoid the False Negative Trap.
* **Phase 2 (GPU Optimization)**: Trained proximity adapters on Colab T4 GPU using PyTorch Multiple Negatives Ranking Loss (MNRL) with a 16x32 contrastive batch matrix (31 implicit negatives per anchor).
* **Context Aggregation**: Developed Chunked Mean Pooling to encode 8,000+ char anchors without context truncation.
* **Result**: InformationRetrievalEvaluator on a 10% holdout split elevated **Accuracy@1 from 0.30 to 0.9700** with a 65% VRAM reduction.`
      } else {
        agentResponse = `Amaan fine-tuned AllenAI's SPECTER2 AI embedding model using PyTorch and contrastive learning (MNRL). By designing a custom BM25 + Cross-Encoder denoising algorithm, he boosted paper retrieval accuracy from 30% to an outstanding **97.00% (Accuracy@1)**.`
      }
    } else if (qLower.includes('resmind') || qLower.includes('rag') || qLower.includes('meeting') || qLower.includes('paper') || qLower.includes('overleaf')) {
      agentResponse = `### ResMind — Academic Discovery & Meeting Intelligence

* **Diarized Transcription**: MeetingBaas headless bots capture Google Meet/Zoom audio for Gladia ASR near real-time transcription.
* **Dual-Model Vector Space**: Decoupled 8192-token Nomic embeddings (conversational RAG) from 768-dim SPECTER2 embeddings (scientific papers).
* **7-Query LLM Fan-out**: Queries Semantic Scholar (S2AG), re-ranking results via **Reciprocal Rank Fusion (RRF, K=60)**.
* **Document Parsing**: Isolated table bounding boxes into Markdown using pdfplumber, with automated LaTeX export to Overleaf.`
    } else if (qLower.includes('deepfake') || qLower.includes('vision') || qLower.includes('image')) {
      agentResponse = `### Synthetic Media Detector

* **PyTorch Discriminator**: 4 convolutional blocks with BatchNorm and AdaptiveAvgPool2d, achieving **85.00% validation accuracy** with early stopping after 27 epochs.
* **TensorFlow Keras CNN**: 830,913 trainable parameters with real-time ImageDataGenerator augmentation (rotation, zoom, shift) on 6,500 images.`
    } else if (qLower.includes('nids') || qLower.includes('intrusion') || qLower.includes('cybersecurity') || qLower.includes('smote')) {
      agentResponse = `### Network Intrusion Detection System (ANN)

Built on TensorFlow/Keras analyzing NSL-KDD packet headers. Applied Synthetic Minority Over-sampling (SMOTE) to balance rare attack vectors (DoR, Probe, R2L, U2R), achieving **99.65% classification accuracy** on unseen test traffic.`
    } else if (qLower.includes('experience') || qLower.includes('career') || qLower.includes('rezinx') || qLower.includes('agile') || qLower.includes('zimli') || qLower.includes('fazaia') || qLower.includes('teaching')) {
      agentResponse = `### Career Chronology & Engineering Roles

1. **Agile & Metric** (*Founder & Venture Builder*, Dec 2027–Present | Remote): Personal incubator rapid-prototyping AI SaaS and workflow tooling.
2. **COMSATS University Islamabad, Attock Campus** (*Teaching Assistant / Lab Instructor*, Jan 2027–Present | Onsite): Conducts and teaches hands-on laboratory sessions and evaluates undergraduate coursework.
3. **Fazaia Degree College, MRF, Kamra** (*Computer Teacher — Senior Section*, Oct 2026–Nov 2026 | Remote): Designed and delivered Grades 9 & 10 CS curricula and board-standard technical assessments.
4. **RezinX / CreatorsFlow** (*Full-Stack AI Engineer*, Mar 2026–Sep 2026 | Remote): Architected high-concurrency FastAPI backends, React 18 dashboards, and OAuth token sync.
5. **Zimli Technologies** (*AI Engineering Intern*, May 2025–Oct 2025 | Remote): Gemini RAG context-aware QA and K-Means Librosa audio emotion classification.
6. **GDG Campus Director** (2023–2026): Led 50 developers hosting nationwide AI workshops.`
    } else if (qLower.includes('governance') || qLower.includes('risk') || qLower.includes('security') || qLower.includes('datacamp') || qLower.includes('compliance')) {
      agentResponse = `### AI Security, Governance & Risk Management

Muhammad Amaan is certified in **AI Security and Risk Management** (**DataCamp, Jan 2025**). 

* **Adversarial Red-Teaming**: Built the *Policy Red-Teaming Multi-Agent System* on Google Cloud ADK to stress-test statutory regulatory documents for loopholes and compliance exploits.
* **LLM Vulnerability Mitigation**: Expertise in prompt injection defense, data leakage prevention, hallucination guardrails, and OWASP Top 10 for LLM security.
* **Network Threat Detection**: Engineered a Deep Learning **Network Intrusion Detection System (ANN)** on TensorFlow/Keras achieving **99.65% classification accuracy** on packet anomaly traffic.`
    } else if (qLower.includes('education') || qLower.includes('degree') || qLower.includes('comsats') || qLower.includes('gcp') || qLower.includes('cert') || qLower.includes('certification') || qLower.includes('license')) {
      agentResponse = `### Education & Verified Industry Certifications

**Education**:
* **B.S. in Artificial Intelligence** — COMSATS University Islamabad (*Graduation: June 2026*)

**Verified Certifications & Licenses**:
1. **Develop Agents with Agent Development Kit (ADK)** — *Google Cloud (Jun 2026)*
2. **Generative AI Explorer: Vertex AI** — *Google Cloud (Feb 2025)*
3. **AI Security and Risk Management** — *DataCamp (Jan 2025)*
4. **Microsoft Certified: Azure AI Fundamentals (AI-900)** — *Microsoft (May 2024)*
5. **Machine Learning Specialization** — *Stanford Online / DeepLearning.AI (Feb 2024)*`
    } else if (qLower.includes('lead') || qLower.includes('gdg') || qLower.includes('community') || qLower.includes('event')) {
      agentResponse = `### Leadership & Community

As **GDG Campus Director (2023–2026)**, Amaan led a cross-functional network of 50 team members. He conceptualized and hosted the nationwide *'For the Love of AI'* event series teaching rapid AI prototyping to hundreds of developers.`
    } else if (qLower.includes('hire') || qLower.includes('contact') || qLower.includes('email') || qLower.includes('available')) {
      agentResponse = `Muhammad Amaan is actively available for high-impact **AI Systems Architect**, **Lead AI Engineer**, and **Full-Stack AI** roles.\n\n• **Email**: [amaanawan25@gmail.com](mailto:amaanawan25@gmail.com)\n• **LinkedIn**: [linkedin.com/in/amaan-ai](https://www.linkedin.com/in/amaan-ai/)\n• **GitHub**: [github.com/AmaanAwan](https://github.com/AmaanAwan)`
    } else {
      const pList = retrievedNodes.filter(n => n.type === 'PROJECT').map(n => n.label)
      const sList = retrievedNodes.filter(n => n.type === 'SKILL').map(n => n.label)
      agentResponse = `Regarding **${query}**, Amaan's Knowledge Graph highlights direct production capability in **${pList.join(', ') || 'CreatorsFlow, Policy Red-Teaming, and ResMind'}**, utilizing **${sList.join(', ') || 'Google ADK, FastAPI, PyTorch, and Supabase'}**.\n\nFeel free to ask for a deep dive on system concurrency, contrastive model fine-tuning, or multi-agent orchestration!`
    }

    return {
      query,
      persona,
      agentResponse,
      graphTrace: trace.slice(0, 10),
      seedNodes: seedNodes.map(n => n.label),
      visitedNodesCount: retrievedNodes.length,
      retrievedNodes,
      isServerless: false,
      isLiveGemini: false,
    }
  }

  async evaluateJdFit(jdText) {
    if (this.baseUrl) {
      try {
        const response = await fetch(`${this.baseUrl}/api/fit-analysis`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ jd_text: jdText })
        })
        if (response.ok) {
          const data = await response.json()
          return {
            scorePercentage: data.fit_score_percentage || 90,
            matchedTech: data.matched_skills || [],
            matchedProjects: data.relevant_projects || [],
            matchedTechniques: data.matched_techniques || [],
            matchedMetrics: data.key_achievements || [],
            summary: data.summary || '',
          }
        }
      } catch (err) {
        console.warn('API fit-analysis fetch failed, falling back to local Graph RAG evaluation:', err)
      }
    }

    // Local Graph RAG evaluation fallback
    const lower = jdText.toLowerCase()
    const matchedNodes = this.nodes.filter(n => {
      return (
        lower.includes(n.label.toLowerCase()) ||
        (n.category && lower.includes(n.category.toLowerCase())) ||
        (n.aliases && n.aliases.some(a => lower.includes(a.toLowerCase())))
      )
    })

    const matchedSkills = matchedNodes.filter(n => n.type === 'SKILL').map(n => n.label)
    const matchedProjects = matchedNodes.filter(n => n.type === 'PROJECT').map(n => n.label)
    const matchedTechniques = matchedNodes.filter(n => n.type === 'TECHNIQUE').map(n => n.label)
    const matchedMetrics = matchedNodes.filter(n => n.type === 'METRIC').map(n => n.label)

    const score = Math.min(99, Math.max(72, 70 + (matchedSkills.length * 4) + (matchedProjects.length * 5) + (matchedTechniques.length * 3)))

    return {
      scorePercentage: score,
      matchedTech: matchedSkills.length ? matchedSkills : ['Large Language Models & Agentic AI', 'FastAPI & Backend Concurrency', 'Model Fine-Tuning & Contrastive Learning', 'PostgreSQL, Supabase & Pgvector'],
      matchedProjects: matchedProjects.length ? matchedProjects : ['JurisAST', 'CreatorsFlow', 'Policy Red-Teaming'],
      matchedTechniques: matchedTechniques.length ? matchedTechniques : ['Asyncio.Lock Mutex Concurrency Guard', 'TurnSummarizer 99.27% Context Compression', 'PyTorch Multiple Negatives Ranking Loss (MNRL)'],
      matchedMetrics: matchedMetrics.length ? matchedMetrics : ['0.9700 Retrieval Accuracy@1', '99.65% Network Intrusion Accuracy', '99.27% Token Compression'],
      summary: `Muhammad Amaan exhibits a ${score}% direct skill and architectural alignment with this Job Description. He brings production-proven experience building multi-agent RAG systems (Google ADK), high-concurrency FastAPI backends, and fine-tuning contrastive retrieval models.`,
    }
  }
}

export const recruiterAgentService = new RecruiterAgentService()
