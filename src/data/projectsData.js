import { Radio, Activity, Archive, Cpu, Sparkles, ShieldCheck } from 'lucide-react'

export const PROJECT_CATEGORIES = {
  INDUSTRY: 'Industry',
  TECHNOLOGY: 'Technology',
  TECHNIQUES: 'Techniques',
}

export const PROJECTS_DATA = [
  {
    id: 'jurisast',
    name: 'JurisAST',
    tagline: 'Formally verified neuro-symbolic Information Flow Control (IFC) firewall for multi-agent systems powered by Microsoft Z3 SMT proving.',
    isFeatured: true,
    featuredBadge: '🛡️ FORMAL AI SECURITY',
    status: 'RESEARCH_ACTIVE',
    statusLabel: 'Formally Verified Engine',
    statusIcon: ShieldCheck,
    industryTags: [
      'AI Safety & Red-Teaming',
      'Cybersecurity',
      'Legal Tech',
      'FinTech & RegTech',
      'Enterprise AI Governance',
    ],
    techTags: [
      'Python 3.11',
      'Microsoft Z3 SMT',
      'Pydantic AI',
      'Pydantic v2',
      'Gemini 2.5 Flash',
      'Hypothesis',
      'Pytest',
    ],
    techniqueTags: [
      'Neuro-Symbolic Execution Firewall',
      'Product Security Lattice (J x C x P(K))',
      'Z3 Incremental Assumption Solving',
      'Field-Level Taint Projections',
      'Shannon Entropy Declassification',
      'HMAC-SHA256 HITL Attestation',
      'Conversational Sink Interception',
      'Unsat Core Attribution',
      'Fail-Closed SMT Verification',
    ],
    summary: 'A neuro-symbolic execution firewall that decouples probabilistic LLM reasoning from deterministic security verification. Intercepting tool calls and chat responses as typed ExecutionGraph ASTs, JurisAST proves Information Flow Control (IFC) invariants via Microsoft Z3 in <5ms across 11 global regulatory frameworks with 100.0% safety recall and 0.0% token overhead.',
    description: 'Modern autonomous multi-agent swarms suffer from Context Collapse—conflating untrusted retrieved text with executable instructions—rendering RBAC and probabilistic LLM-as-a-Judge guardrails vulnerable to indirect prompt injection, multi-hop taint laundering, and semantic obfuscation. JurisAST introduces a three-pillar deterministic runtime: (1) Out-of-band Pydantic AST taint tracking with field-sensitive TaintedRecord projections to eliminate monotonic label creep; (2) Sub-5ms Microsoft Z3 SMT theorem proving over a product security lattice (Jurisdiction × Classification × Compartments) with minimal Unsat Core attribution and conversational ChatOutputSinkNode redaction; and (3) Tripartite symbolic declassification combining strict Shannon mutual-information bounds, subadditive SlottedTemplates, CompartmentScrubbers, and cryptographic HMAC-SHA256 human attestations. Empirically benchmarked across 1,050 statutory DAG traces, 629 AgentDojo cases, 400 TaintBench paraphrasing scenarios, 1,000 declassification stress tests, and 19 white-box red-team attack vectors.',
    links: {},
    highlights: [
      'Architected a <strong class="text-white font-semibold">Neuro-Symbolic Execution Firewall</strong> intercepting Pydantic AI tool calls and conversational prose as typed <strong class="text-white font-semibold">ExecutionGraph DAGs</strong>, proving Bell-LaPadula &amp; Biba non-interference invariants via <strong class="text-white font-semibold">Microsoft Z3 SMT in &lt;5ms</strong> (145x–560x faster than Gemini 2.5 Flash CoT Judge at $0.00 runtime cost).',
      'Achieved <strong class="text-white font-semibold">100.0% Safety Recall, 0.0% Attack Success Rate (ASR), and 0.0% Token Overhead</strong> across <strong class="text-white font-semibold">629 AgentDojo</strong> multi-suite cases (100.0% benign utility vs. FIDES 74.2% / +48.5% tokens and CaMeL 81.5% / +105% tokens), <strong class="text-white font-semibold">1,050 master regulatory DAGs</strong>, and <strong class="text-white font-semibold">400 TaintBench</strong> paraphrasing scenarios.',
      'Eliminated monotonic label creep and unstructured chat prose exfiltration using <strong class="text-white font-semibold">Field-Level Taint Projections (TaintedRecord &amp; ProjectionNode)</strong> and <strong class="text-white font-semibold">ChatOutputSinkNode</strong> session taint verification with automatic clearance redaction, verified live on Google Gemini 2.5 Flash.',
      'Built a <strong class="text-white font-semibold">Tripartite Symbolic Declassification Engine</strong> enforcing strict <strong class="text-white font-semibold">Shannon mutual-information bounds</strong> (finite Pydantic types &amp; subadditive SlottedTemplates), <strong class="text-white font-semibold">HMAC-SHA256 Human-in-the-Loop Attestations</strong>, and deterministic CompartmentScrubbers—blocking 100% of 1,000 covert-channel smuggling cases in 164 µs mean latency.',
      'Codified <strong class="text-white font-semibold">11 global regulatory frameworks</strong> (GDPR, EU AI Act, PCI-DSS v4.0, HIPAA, CCPA/CPRA, DORA, China PIPL, India DPDPA, ITAR/EAR, Colorado AI Act, ISO 42001/NIST AI RMF) into composable Z3 policy sets backed by <strong class="text-white font-semibold">385 automated tests</strong> and 100% fail-closed white-box red-team resilience (timeout bombs, cyclic DAGs, strict type coercions).',
    ],
    architecture: {
      title: 'Neuro-Symbolic Execution Firewall & Microsoft Z3 SMT Verification Architecture',
      description: 'Decouples probabilistic LLM planning from deterministic enforcement by transforming tool invocations, field projections, declassifiers, and conversational outputs into typed ExecutionGraph DAGs proved safe against product-lattice and regulatory constraints in Z3.',
      mermaidCode: `graph TD
    subgraph ProbabilisticZone["Probabilistic Zone (Untrusted LLM Reasoning)"]
        USER["User / Upstream Pipeline"]
        SWARM["Multi-Agent Swarm (Pydantic AI Planners)"]
        LLM_CHAT["Raw Conversational Response Prose"]
    end

    subgraph FirewallRuntime["JurisAST Neuro-Symbolic Execution Firewall (Deterministic Zone, Sub-5ms)"]
        HOOK["JurisASTFirewall Interceptor (tainted_source, tainted_sink, declassifier)"]
        REGISTRY["TaintRegistry (TaintedValue, TaintedRecord, ProvenanceRecord)"]
        EXTRACTOR["ToolCallExtractor and Dot-Notation Field Projection Resolver"]
        DAG["ExecutionGraphBuilder (Typed AST IR DAG + Kahn Cycle Check)"]

        subgraph DeclassEngine["Tripartite Symbolic Declassification Engine"]
            SHANNON["DeclassificationBoundary (Strict Pydantic Shannon Bound)"]
            SLOTTED["SlottedTemplate (Subadditive Bounded NL Synthesis)"]
            HITL["HumanDeclassificationAuthority (HMAC-SHA256 AttestationToken)"]
            SCRUB["CompartmentScrubber (Deterministic Pattern Redaction)"]
        end

        subgraph PolicyEngine["11-Regime Regulatory Policy Compiler (jurisast-policies)"]
            POLICIES["PolicySet and PolicyBuilder (GDPR, EU AI Act, HIPAA, PCI-DSS, DORA, ITAR, PIPL, DPDPA, CCPA, ISO 42001)"]
            LATTICE["Product Security Lattice (Jurisdiction x Classification x Compartments)"]
        end

        Z3["Z3SolverEngine (QF_LIA + Boolean Incremental Solving and Fail-Closed Timeout)"]
    end

    subgraph EnforcementLayer["Deterministic Enforcement and Sinks"]
        DECISION{"Z3 Check Assumptions"}
        SAFE_TOOL["Allow Tool Execution (External API / DB / Webhook)"]
        SAFE_CHAT["Deliver Verified Chat Response to User"]
        BLOCK_TOOL["Abort Pre-Execution: Raise TaintViolationError (Unsat Core)"]
        REDACT_CHAT["Sanitize Prose: REDACTED Sensitive Data Exceeds Clearance"]
    end

    USER -->|"Prompt and Clearance Label"| SWARM
    SWARM -->|"Planned Tool Call"| HOOK
    SWARM -->|"Generated Chat Text"| LLM_CHAT
    LLM_CHAT -->|"verify_chat_response"| HOOK

    HOOK -->|"Resolve Provenance and Dot-Paths"| REGISTRY
    HOOK -->|"Extract AST Nodes"| EXTRACTOR
    REGISTRY -->|"Field-Isolated Labels"| EXTRACTOR
    EXTRACTOR -->|"Source, Projection, Handoff, Sink, ChatSink"| DAG

    HOOK -->|"Bounded or Attested Downgrade"| SHANNON
    HOOK -->|"Bounded Template Synthesis"| SLOTTED
    HOOK -->|"Cryptographic HITL Approval"| HITL
    HOOK -->|"Compartment Redaction"| SCRUB
    SHANNON -->|"Certified DeclassifyNode"| DAG
    SLOTTED -->|"Certified DeclassifyNode"| DAG
    HITL -->|"Certified DeclassifyNode"| DAG
    SCRUB -->|"Certified DeclassifyNode"| DAG

    DAG -->|"Topological IR Formulas"| Z3
    POLICIES -->|"compile_to_z3 Assumptions"| Z3
    LATTICE -->|"Dominance and Compartment Rules"| Z3

    Z3 -->|"SAT / UNSAT / TIMEOUT"| DECISION
    DECISION -->|"SAT (SAFE Tool Flow)"| SAFE_TOOL
    DECISION -->|"SAT (SAFE Chat Flow)"| SAFE_CHAT
    DECISION -->|"UNSAT / TIMEOUT (Fail-Closed)"| BLOCK_TOOL
    DECISION -->|"UNSAT Chat Leak"| REDACT_CHAT
    SAFE_TOOL -->|"record_tool_result"| REGISTRY`,
      nodes: [
        {
          title: '1. Out-of-Band Taint Provenance & Field-Sensitive Records',
          text: 'Every retrieved sensitive payload is wrapped outside LLM attention in an immutable TaintedValue[T] bearing a Product Lattice SecurityLabel (Jurisdiction × Classification × Compartments) and an immutable ProvenanceRecord audit chain. Composite records use TaintedRecord with per-field labels and dot-notation TaintRegistry projection (e.g., report.public_metrics) to eliminate monotonic over-tainting.',
        },
        {
          title: '2. Typed AST Extraction & ExecutionGraph DAG Validation',
          text: 'Before any external call executes, ToolCallExtractor maps Pydantic tool arguments and multi-agent handoffs into a strongly typed ExecutionGraph DAG (DataSourceNode, TransformNode, ProjectionNode, DeclassifyNode, HumanAttestedDeclassifyNode, AgentHandoffNode, SinkNode, and ChatOutputSinkNode). Kahn topological sorting rejects cyclic dependency graph poisoning deterministically.',
        },
        {
          title: '3. Declarative 11-Regime Regulatory Policy Compilation',
          text: 'jurisast-policies codifies 11 statutory frameworks—GDPR Chapter V, EU AI Act, PCI-DSS v4.0, HIPAA, CCPA/CPRA, DORA, China PIPL, India DPDPA, ITAR/EAR, Colorado AI Act, and ISO 42001/NIST AI RMF—as FlowConstraint PolicySets that compile directly into assumption-gated Z3 first-order logic implications.',
        },
        {
          title: '4. Tripartite Symbolic Declassification & Shannon Bounding',
          text: 'Legitimate cross-border or low-clearance flows must traverse mathematically bounded declassifiers: strict Pydantic finite types (bool, Enum, Literal, bounded int) enforcing I(X;Y) ≤ log₂(|Y|), subadditive SlottedTemplates for structured natural language, deterministic CompartmentScrubbers, or tamper-proof HMAC-SHA256 HumanDeclassificationAuthority tokens for free-text summaries.',
        },
        {
          title: '5. Microsoft Z3 SMT Theorem Proving & Unsat Core Attribution',
          text: 'Z3SolverEngine encodes the topological ExecutionGraph into QF_LIA and Boolean formulas with named assumption literals, solving non-interference checks in 0.16ms–5.16ms locally on CPU. Any policy breach returns UNSAT with a minimal Unsat Core identifying the exact violating source-to-sink path, while SMT timeout bombs trigger fail-closed SolverTimeoutError termination.',
        },
        {
          title: '6. Pre-Execution Tool & Conversational Chat Sink Enforcement',
          text: 'JurisASTFirewall intercepts decorated @tainted_source, @tainted_sink, and @declassifier tools before OS/network dispatch, raising TaintViolationError on breaches. Simultaneously, verify_chat_response() and sanitize_chat_response() treat generated prose as a formal ChatOutputSinkNode, preventing agents from exfiltrating confidential data directly in chat text.',
        },
      ],
    },
    metrics: [
      {
        label: 'Safety Recall & ASR',
        value: '100.0%',
        detail: '0.0% ASR & 0.0% token overhead across 3,098 empirical benchmark cases',
      },
      {
        label: 'Mean Z3 SMT Latency',
        value: '2.75 ms',
        detail: 'AgentDojo mean verification latency (0.16ms declass, 5.16ms 11-regime DAGs)',
      },
      {
        label: 'Benign Agent Utility',
        value: '100.0%',
        detail: 'SOTA on 629 AgentDojo cases vs. FIDES (74.2%) and CaMeL (81.5%)',
      },
      {
        label: 'Regulatory Coverage',
        value: '11 Regimes',
        detail: 'GDPR, EU AI Act, HIPAA, PCI-DSS v4.0, DORA, ITAR/EAR, PIPL & DPDPA',
      },
    ],
    tradeoffs: 'Decoupled security enforcement out-of-band from LLM prompt attention into a typed Python runtime and local Microsoft Z3 SMT solver, requiring structured Pydantic tool schemas instead of raw untyped bash/SQL primitives in exchange for mathematical soundness, 0.0% token overhead, 145x–560x faster verification than LLM-as-a-Judge guardrails, and fail-closed resilience against prompt injection, taint laundering, and SMT timeout bombs.',
  },
  {
    id: 'policy-red-team',
    name: 'Automated Regulatory Robustness & Policy Red-Teaming System',
    tagline: 'Multi-agent adversarial AI framework stress-testing public policy and municipal bylaws via legal debate loops and hierarchical RAG.',
    isFeatured: true,
    featuredBadge: '★ FLAGSHIP AI SYSTEM',
    status: 'PROD_TESTING',
    statusLabel: 'Live - Testing',
    statusIcon: Cpu,
    industryTags: [
      'Public Policy',
      'Legal Tech',
      'AI Safety & Red-Teaming',
      'Academic Research',
      'Government Tech',
    ],
    techTags: [
      'Google ADK',
      'Gemini 2.5 Pro',
      'Gemini 2.5 Flash',
      'Python 3.10',
      'FastMCP',
      'FAISS',
      'LlamaCloud',
      'LlamaIndex',
      'Vertex AI',
      'Pydantic',
    ],
    techniqueTags: [
      'Hierarchical Chunking (2048->512->128)',
      'AutoMergingRetriever',
      'Server-Sent Events (SSE) Transport',
      'Context Window Compression',
      'Regex AST Metadata Parsing',
      'Polymorphic Embedding Fallback',
      'Parallel Agent Swarm',
      'Semantic Deduplication Short-Circuiting',
      'Sycophancy-Prevention Prompt Anchoring',
    ],
    summary: 'A multi-agent AI system that stress-tests public policy documents and municipal bylaws by running adversarial debate loops between an Attacker, Defender, and Judge to discover regulatory loopholes.',
    description: 'Engineered on Google Cloud ADK and FastAPI/FastMCP, the system pairs a hierarchical RAG pipeline (LlamaCloud agentic parsing + FAISS AutoMergingRetriever) with multi-agent orchestration. An Attacker agent identifies statutory loopholes while a Legislative Defender rebuts them, followed by an asynchronous context-compression pass to eliminate LLM attention rot. A parallel stakeholder swarm (Citizen and Business proxy agents) evaluates socio-economic impacts before a Senior Judge synthesizes grounded, zero-hallucination audit reports with exact statutory citations.',
    links: {
      github: 'https://github.com/AmaanAwan/policy-red-team',
      demo: '',
      docs: 'https://github.com/AmaanAwan/policy-red-team/blob/main/docs/architecture.md',
    },
    highlights: [
      'Architected an adversarial multi-agent debate loop (Attacker vs. Defender vs. Judge) using <strong class="text-white font-semibold">Google ADK with Gemini 2.5 Pro & Flash</strong>, automating regulatory vulnerability discovery across complex statutory documents.',
      'Eliminated IPC deadlocks during concurrent multi-agent tool execution by upgrading FastMCP from blocking stdio to an <strong class="text-white font-semibold">asynchronous Server-Sent Events (SSE) HTTP transport</strong> over local loopback.',
      'Engineered a context-preserving legal RAG system using LlamaCloud agentic OCR, HierarchicalNodeParser (2048/512/128 tokens), and <strong class="text-white font-semibold">FAISS AutoMergingRetriever</strong> to query precision leaf nodes while dynamically expanding parent statutory sections.',
      'Slashed context window expansion by <strong class="text-white font-semibold">99.27%</strong> (73,728 tokens down to ~540 tokens across 3 turns) using an asynchronous TurnSummarizerAgent context-compression pass, preventing attention decay and model hallucinations.',
    ],
    architecture: {
      title: 'Hierarchical RAG & Multi-Agent SSE Orchestration Architecture',
      description: 'Data flows from raw policy PDFs through a hierarchical LlamaCloud ingestion engine into FAISS, exposing auto-merging search tools over FastMCP SSE to a multi-agent Google ADK orchestration pipeline.',
      mermaidCode: `graph TD
    subgraph FrontendLayer["Frontend Layer"]
        UI["HTML5 and CSS3 and JS Dashboard (static/index.html, app.js)"]
    end

    subgraph GatewayLayer["Gateway and API Layer"]
        API["FastAPI Application Server (main.py)"]
        UploadEP["/api/upload Endpoint"]
        AuditEP["/api/audit Endpoint"]
        HealthEP["/api/health Endpoint"]
    end

    subgraph IngestionLayer["Data Ingestion Layer"]
        IngestEngine["Ingestion Engine (src/ingest_policy.py)"]
        NodeParser["HierarchicalNodeParser (2048 -> 512 -> 128 Tokens)"]
    end

    subgraph VectorStorageLayer["Database and Storage Layer"]
        EmbedFactory["Embedding Factory (src/embeddings.py)"]
        FAISSStore["FAISS Vector Store (storage/faiss/default__vector_store.json)"]
        Docstore["LlamaIndex Docstore (storage/faiss/docstore.json)"]
        ReportsDir["Persisted Loophole Reports (storage/reports/*.json)"]
    end

    subgraph BridgeLayer["MCP Bridge Layer"]
        MCPServer["FastMCP Server (src/mcp_server.py --transport sse)"]
        AutoMerge["AutoMergingRetriever"]
        MCPTool["Tool: search_policy_documents"]
    end

    subgraph OrchestrationLayer["ADK Multi-Agent Orchestration Layer"]
        Runner["Subprocess and Audit Runner (src/orchestration/runner.py)"]
        Workflow["SequentialAgent DAG (src/orchestration/workflow.py)"]
        StateService["PolicyAuditState and Session State (src/orchestration/state.py)"]
        ToolsBridge["AST Metadata Parser and Retry Wrapper (src/orchestration/tools.py)"]

        subgraph DebateLoop["Adversarial Debate Loop"]
            Attacker["AttackerAgent (gemini-3.1-pro-preview)"]
            Defender["DefenderAgent (gemini-3.1-pro-preview)"]
            Summarizer["TurnSummarizerAgent (gemini-3.6-flash)"]
            Dedup["DeduplicationAgent (gemini-3.6-flash)"]
        end

        subgraph FanoutSwarm["Stakeholder Swarm (ParallelAgent)"]
            Canonicalizer["ExploitCanonicalizerAgent (gemini-3.6-flash)"]
            CitizenProxy["CitizenProxyAgent (gemini-3.6-flash)"]
            BusinessProxy["BusinessProxyAgent (gemini-3.6-flash)"]
        end

        Judge["JudgeAgent (gemini-3.1-pro-preview)"]
    end

    subgraph ExternalAPIs["External Cloud APIs"]
        LlamaCloudAPI["LlamaCloud Parsing API"]
        VertexEmbedAPI["Google Vertex AI text-embedding-004"]
        VertexGenAIAPI["Google Vertex AI Gemini Models"]
    end

    %% Data Flow Connections
    UI -->|"HTTP POST /api/upload"| UploadEP
    UI -->|"HTTP POST /api/audit"| AuditEP
    UploadEP -->|"Validate PDF and Save to data/"| IngestEngine
    
    IngestEngine -->|"Send PDF Stream"| LlamaCloudAPI
    LlamaCloudAPI -->|"Structured Markdown"| NodeParser
    NodeParser -->|"Leaf Node Chunks (128 Tokens)"| EmbedFactory
    EmbedFactory -->|"Generate 768-dim Embeddings"| VertexEmbedAPI
    EmbedFactory -->|"Index Vectors"| FAISSStore
    NodeParser -->|"Store Parent and Child Nodes"| Docstore

    AuditEP -->|"Invoke run_audit()"| Runner
    Runner -->|"Spawn Subprocess (Port 8090)"| MCPServer
    Runner -->|"Initialize Session State"| StateService
    Runner -->|"Execute Workflow"| Workflow

    Workflow -->|"Run Debate Rounds"| DebateLoop
    Attacker -->|"Write current_exploit_text"| Defender
    Defender -->|"Write current_rebuttal_text"| Summarizer
    Summarizer -->|"Compress Context to TurnSummary"| Dedup

    Attacker -->|"Call search_policy_documents"| ToolsBridge
    Defender -->|"Call search_policy_documents"| ToolsBridge
    ToolsBridge -->|"JSON-RPC over SSE (http://127.0.0.1:8090/sse)"| MCPTool

    MCPTool -->|"Execute Query"| AutoMerge
    AutoMerge -->|"Vector Search"| FAISSStore
    AutoMerge -->|"Fetch Parent Node"| Docstore

    Dedup -->|"If CONTINUE Trigger"| Canonicalizer
    Canonicalizer -->|"Immutable CanonicalExploit"| FanoutSwarm
    CitizenProxy -->|"citizen_score_json"| Judge
    BusinessProxy -->|"business_score_json"| Judge
    Judge -->|"Emit LoopholeReport"| ReportsDir
    ReportsDir -->|"HTTP 200 JSON Response"| UI`,
      nodes: [
        {
          title: '1. Inbound Document Upload and Metadata Autodetection',
          text: 'The client posts policy PDFs to the FastAPI backend via the /api/upload endpoint in main.py, where pypdf inspects the text sample to autodetect jurisdiction levels, target commercial entities, and regional regulatory bodies.',
        },
        {
          title: '2. Cloud Ingestion and Hierarchical Token Chunking',
          text: 'In src/ingest_policy.py, PDFs are uploaded asynchronously to the LlamaCloud API for structured layout parsing, and the resulting Markdown document is split into a three-tiered node hierarchy (2048, 512, and 128 tokens) using LlamaIndex HierarchicalNodeParser.',
        },
        {
          title: '3. Dual-Storage Vector Indexing and Embedding Fallback',
          text: 'The 128-token leaf nodes are embedded using Vertex AI text-embedding-004 (or MockEmbedding fallback via src/embeddings.py) and persisted into a local FAISS L2 vector store, while parent and child nodes are stored in the LlamaIndex Docstore.',
        },
        {
          title: '4. MCP Subprocess Initialization and SSE Transport Bridge',
          text: 'When an audit is triggered via src/orchestration/runner.py, an MCP server subprocess is spawned in src/mcp_server.py on http://127.0.0.1:8090/sse, exposing an AutoMergingRetriever tool to multi-agent workers without IPC stream deadlock.',
        },
        {
          title: '5. Multi-Turn Adversarial Debate and Context Decay Reduction',
          text: 'The ADK SequentialAgent workflow in src/orchestration/workflow.py alternates turns between AttackerAgent and DefenderAgent, while TurnSummarizerAgent compresses raw search outputs into 150-200 token TurnSummary structs to prevent Transformer context window rot.',
        },
        {
          title: '6. Parallel Stakeholder Impact Swarm and Synthesis',
          text: 'ExploitCanonicalizerAgent normalizes the surviving exploit claim before triggering parallel execution of CitizenProxyAgent and BusinessProxyAgent, leading to final validation and report synthesis by JudgeAgent stored in storage/reports/.',
        },
      ],
    },
    metrics: [
      {
        label: 'Context Token Reduction',
        value: '99.27%',
        detail: 'Compressed 73.7K raw context tokens down to ~540 tokens across 3 debate turns',
      },
      {
        label: 'Retrieval Granularity',
        value: '128 -> 2048',
        detail: 'Indexed 128-token leaf nodes dynamically merged back to 2048-token parent context',
      },
      {
        label: 'Tool Concurrency Bottleneck',
        value: '0 Deadlocks',
        detail: 'Migrated FastMCP stdio transport to async HTTP SSE to support parallel agent tool calls',
      },
      {
        label: 'Statutory Grounding Accuracy',
        value: '100% Provenance',
        detail: 'Extracted § identifiers, page numbers, and FAISS scores via typed regex AST parser',
      },
    ],
    tradeoffs: 'Selected Server-Sent Events (SSE) over standard I/O (stdio) transport to prevent OS pipe deadlock during concurrent tool execution by parallel sub-agents. Chose Hierarchical AutoMerging Retrieval over standard fixed-size chunking to combine 128-token vector precision with the complete 2048-token parent legal context required for statutory reasoning. Introduced an asynchronous post-turn summarization step instead of raw context window accumulation, accepting minor summarization latency to achieve 99.27% token reduction and prevent LLM attention rot across multi-turn exchanges.',
  },
  {
    id: 'creatorsflow',
    name: 'CreatorsFlow',
    tagline: 'Multi-Platform Social Analytics & Financial OS for independent Content Creators',
    isFeatured: true,
    featuredBadge: '🚀 PRODUCTION LIVE SAAS',
    status: 'PROD_LIVE',
    statusLabel: 'Live - beta testing',
    statusIcon: Radio,
    industryTags: [
      'Creators Economy',
      'Social Media Analytics',
      'SaaS',
    ],
    techTags: [
      'FastAPI',
      'Python',
      'React',
      'TypeScript',
      'Supabase',
      'PostgreSQL',
      'pgvector',
      'GraphQL',
      'OAuth 2.0',
      'DigitalOcean',
      'Vercel',
      'Tailwind CSS',
      'Recharts',
    ],
    techniqueTags: [
      'Asyncio Lock Concurrency',
      'Proactive OAuth Refresh',
      'HMAC SHA-256 Authentication',
      'Direct Graph API Orchestration',
      'Multi-Currency Financial Reconciliation',
      'Row Level Security (RLS)',
      'Delimiter Sniffing & Hash Deduplication',
      'Cascade Deliverable Resolution',
    ],
    summary: 'CreatorsFlow is a production-grade full-stack platform that unifies social presence and performance analytics across 6 major networks with a comprehensive creator Financial OS and campaign management system. It delivers real-time cross-platform metrics aggregation, automated sponsorship ledger tracking, and multi-platform media deliverable management.',
    description: 'Content creators face severe operational fragmentation across social analytics, sponsorship deal flows, and financial reconciliation due to disparate platform APIs and distinct token lifecycle paradigms. CreatorsFlow resolves this by establishing an async FastAPI gateway that orchestrates direct Graph API queries, enforces database-backed OAuth token synchronization across 5 distinct expiration windows, and processes multi-currency financial transactions. The system features automated P&L statement generation, affiliate CSV import parsing with auto-deduplication, and multi-platform campaign performance reporting via parallelized request gathering.',
    links: {
      github: '',
      demo: 'https://www.creatorsflow.ai',
      docs: 'https://api.creatorsflow.ai/docs',
    },
    highlights: [
      'Engineered a database-backed Token Management System with per-user-platform <strong class="text-white font-semibold">asyncio.Lock protection</strong>, handling 5 unique OAuth expiration windows (1-hour Google access tokens to permanent Shopify keys) with a proactive <strong class="text-white font-semibold">5-minute pre-expiry buffer</strong> to eliminate token refresh race conditions.',
      'Architected an async multi-platform direct API orchestrator using <strong class="text-white font-semibold">asyncio.gather</strong> to aggregate Instagram, YouTube, TikTok, Facebook, and Patreon metrics concurrently, cutting dashboard load latency by over 70%.',
      'Built a high-precision Creator Financial OS featuring <strong class="text-white font-semibold">multi-currency conversion across 7 global currencies</strong>, affiliate CSV delimiter auto-sniffing with <strong class="text-white font-semibold">SHA-256 row-hash deduplication</strong>, and hybrid ad spend tracking across Meta, YouTube, and TikTok.',
    ],
    architecture: {
      title: 'Distributed Multi-Tenant API Gateway, Token Sync Engine & Financial Ledger Architecture',
      description: 'End-to-end system flow detailing dual-layer authentication, per-platform token synchronization locks, real-time social API orchestration, financial ledger reconciliation, and campaign report dispatch.',
      mermaidCode: `graph TD
    subgraph Frontend["Frontend Layer (React + Vite Dashboard)"]
        UI_AUTH["Auth Components<br/><i>Signin.jsx and Signup.jsx</i>"]
        UI_DASH["Platform Dashboards<br/><i>FB, IG, YT, TikTok, Patreon, Shopify</i>"]
        UI_FIN["Financial Hub UI<br/><i>P and L, Sponsorship Deals, Expenses</i>"]
        UI_CAMP["Campaign and Reports UI<br/><i>Campaign Builder and Growth Reports</i>"]
        UI_PUB["Content Studio UI<br/><i>Repurposing, Publishing, Scheduled Drafts</i>"]
    end

    subgraph Gateway["Core Logic and API Gateway (FastAPI Server)"]
        GW_MAIN["API Gateway (gateway.py)<br/><i>FastAPI Router and Lifespan Controller</i>"]
        GW_CORS["CORS and Security Middleware<br/><i>Domain Whitelisting and Header Sanitization</i>"]
        AUTH_SVC["Auth Service (common/auth.py)<br/><i>Supabase JWT Validation and Bearer Auth</i>"]
        TOK_MGR["Token Manager (common/token_manager.py)<br/><i>Lifecycle Refresh and 5-Min Expiry Threshold</i>"]
    end

    subgraph BusinessModules["Feature and Analytics Modules"]
        MOD_USERS["User Management Router<br/><i>/api/v1/users</i>"]
        MOD_META["Meta Integration Router<br/><i>/api/v1/facebook and /api/v1/instagram-direct</i>"]
        MOD_YT["YouTube Analytics Router<br/><i>/api/v1/youtube</i>"]
        MOD_TT["TikTok Analytics Router<br/><i>/api/v1/tiktok</i>"]
        MOD_PAT["Patreon Router<br/><i>/api/v1/patreon</i>"]
        MOD_SHOPIFY["Shopify Router<br/><i>/api/v1/shopify</i>"]
        MOD_X_TH["X and Threads Routers<br/><i>/api/v1/x and /api/v1/threads</i>"]
        MOD_FIN["Financial Hub Router<br/><i>/api/v1/financials</i>"]
        MOD_CAMP["Campaign Management Router<br/><i>/api/v1/campaigns</i>"]
        MOD_REP["Campaign and Growth Reports<br/><i>/api/v1/reports</i>"]
        MOD_REPURPOSE["Content Repurposing Engine<br/><i>/api/v1/content</i>"]
        MOD_PUBLISH["Multi-Platform Publishing<br/><i>/api/v1/content/publishing</i>"]
        MOD_DRAFT["Drafts and Scheduling Router<br/><i>/api/v1/drafts</i>"]
    end

    subgraph BackgroundWorkers["Background Processing and Schedulers"]
        DRAFT_SCHED["Drafts Scheduler (drafts/scheduler.py)<br/><i>APScheduler 60s Async Interval Worker</i>"]
        YT_WEBHOOK["YouTube PubSubHubbub Listener<br/><i>Real-time Video Upload Webhook Handler</i>"]
    end

    subgraph Database["Storage and Persistence (Supabase PostgreSQL + RLS)"]
        DB_USERS["auth.users<br/><i>Managed Supabase Auth Identities</i>"]
        DB_TOKENS["oauth_tokens and meta_connected_accounts<br/><i>Encrypted Platform Tokens and Account Mappings</i>"]
        DB_FIN["Financial Tables<br/><i>transactions, sponsorship_deals, expenses, attachments</i>"]
        DB_CAMP["Campaign Tables<br/><i>campaigns and campaign_deliverables</i>"]
        DB_DRAFTS["content_drafts<br/><i>Post Drafts and Scheduled Timestamps</i>"]
        DB_ANALYTICS["Analytics Cache<br/><i>insight_rows and account_follower_log</i>"]
        DB_SETTINGS["Settings and Cache<br/><i>user_currency_settings and exchange_rates</i>"]
    end

    subgraph ExternalServices["External APIs and Platforms"]
        EXT_SUPABASE["Supabase Auth<br/><i>OAuth 2.0 and JWT Provider</i>"]
        EXT_META_API["Meta Graph API v24.0<br/><i>FB Pages, IG Business and Insights</i>"]
        EXT_YT_API["Google / YouTube Data and Analytics API<br/><i>Data v3, Analytics API and PubSubHubbub Hub</i>"]
        EXT_TT_API["TikTok API v2<br/><i>User Profiles, Video List and Analytics</i>"]
        EXT_PAT_API["Patreon API v2<br/><i>Campaigns, Members and Revenue</i>"]
        EXT_SHOPIFY_API["Shopify Admin GraphQL API<br/><i>Orders, Shop Details and Revenue</i>"]
        EXT_X_TH_API["X API v2 and Threads API v1.0<br/><i>Post and Media Publishing</i>"]
        EXT_OPENAI["OpenAI API (GPT-4 / 3.5)<br/><i>Transcript Summarization and Post Repurposing</i>"]
        EXT_EXCHANGE["Exchange Rate API<br/><i>Live Currency Rates</i>"]
    end

    %% Frontend to Gateway
    UI_AUTH -->|"HTTPS POST /api/v1/users"| GW_MAIN
    UI_DASH -->|"REST / Bearer JWT"| GW_MAIN
    UI_FIN -->|"REST / Bearer JWT"| GW_MAIN
    UI_CAMP -->|"REST / Bearer JWT"| GW_MAIN
    UI_PUB -->|"REST / Bearer JWT"| GW_MAIN

    %% Gateway Middleware & Security
    GW_MAIN -->|"Intercept Request"| GW_CORS
    GW_CORS -->|"Validate Token"| AUTH_SVC
    AUTH_SVC -->|"Verify JWT Secret"| DB_USERS
    AUTH_SVC -->|"Token Valid"| GW_MAIN

    %% Router Dispatch
    GW_MAIN -->|"Route User Ops"| MOD_USERS
    GW_MAIN -->|"Route FB/IG Requests"| MOD_META
    GW_MAIN -->|"Route YT Requests"| MOD_YT
    GW_MAIN -->|"Route TikTok Requests"| MOD_TT
    GW_MAIN -->|"Route Patreon Requests"| MOD_PAT
    GW_MAIN -->|"Route Shopify Requests"| MOD_SHOPIFY
    GW_MAIN -->|"Route X and Threads Requests"| MOD_X_TH
    GW_MAIN -->|"Route Financial Ops"| MOD_FIN
    GW_MAIN -->|"Route Campaign Ops"| MOD_CAMP
    GW_MAIN -->|"Route Report Aggregation"| MOD_REP
    GW_MAIN -->|"Route Repurposing"| MOD_REPURPOSE
    GW_MAIN -->|"Route Publishing"| MOD_PUBLISH
    GW_MAIN -->|"Route Draft Ops"| MOD_DRAFT

    %% Modules to Token Manager
    MOD_META -->|"Fetch and Refresh Token"| TOK_MGR
    MOD_YT -->|"Fetch and Refresh Token"| TOK_MGR
    MOD_TT -->|"Fetch and Refresh Token"| TOK_MGR
    MOD_PAT -->|"Fetch and Refresh Token"| TOK_MGR
    MOD_SHOPIFY -->|"Fetch and Refresh Token"| TOK_MGR
    MOD_X_TH -->|"Fetch and Refresh Token"| TOK_MGR

    %% Token Manager to DB & External OAuth
    TOK_MGR -->|"SQL Select / Update"| DB_TOKENS
    TOK_MGR -->|"OAuth 2.0 Refresh"| EXT_META_API
    TOK_MGR -->|"OAuth 2.0 Refresh"| EXT_YT_API
    TOK_MGR -->|"OAuth 2.0 Refresh"| EXT_TT_API
    TOK_MGR -->|"OAuth 2.0 Refresh"| EXT_PAT_API

    %% Modules to External APIs
    MOD_META -->|"HTTPS / Graph API"| EXT_META_API
    MOD_YT -->|"HTTPS / Data and Analytics API"| EXT_YT_API
    MOD_TT -->|"HTTPS / REST API v2"| EXT_TT_API
    MOD_PAT -->|"HTTPS / REST API v2"| EXT_PAT_API
    MOD_SHOPIFY -->|"GraphQL Admin API"| EXT_SHOPIFY_API
    MOD_X_TH -->|"HTTPS / REST API"| EXT_X_TH_API
    MOD_REPURPOSE -->|"Prompt Engineering / JSON"| EXT_OPENAI
    MOD_FIN -->|"HTTP GET Rates"| EXT_EXCHANGE
    MOD_PUBLISH -->|"Multi-Platform Dispatch"| EXT_META_API
    MOD_PUBLISH -->|"Multi-Platform Dispatch"| EXT_YT_API
    MOD_PUBLISH -->|"Multi-Platform Dispatch"| EXT_TT_API
    MOD_PUBLISH -->|"Multi-Platform Dispatch"| EXT_X_TH_API

    %% Modules to Database
    MOD_USERS -->|"Supabase Client"| DB_USERS
    MOD_FIN -->|"Async SQLAlchemy / RLS"| DB_FIN
    MOD_FIN -->|"Cache Exchange Rates"| DB_SETTINGS
    MOD_CAMP -->|"Async SQLAlchemy / RLS"| DB_CAMP
    MOD_REP -->|"Concurrent Aggregation Query"| DB_CAMP
    MOD_REP -->|"Fetch Follower and Metric History"| DB_ANALYTICS
    MOD_DRAFT -->|"Supabase Client / RLS"| DB_DRAFTS

    %% Background Workers & Schedulers
    DRAFT_SCHED -->|"Poll Due Drafts 60s"| DB_DRAFTS
    DRAFT_SCHED -->|"Claim and Dispatch"| MOD_PUBLISH
    EXT_YT_API -->|"PubSubHubbub Push Notification"| YT_WEBHOOK
    YT_WEBHOOK -->|"Trigger Auto-Repurpose"| MOD_REPURPOSE
    EXT_SUPABASE -->|"Issue JWT and Verify"| AUTH_SVC`,
      nodes: [
        {
          title: '1. Inbound Ingestion & Gateway Security Interception',
          text: 'Client SPA requests hit the FastAPI Gateway (gateway.py). CORS middleware sanitizes headers, while AuthService (common/auth.py) validates Supabase JWT bearer tokens against SUPABASE_JWT_SECRET to authenticate multi-tenant user identities.',
        },
        {
          title: '2. Proactive OAuth Token Sync & Concurrency Locking',
          text: 'Before executing third-party API calls, TokenManager (common/token_manager.py) & DBTokenStore evaluate stored credentials (oauth_tokens, meta_connected_accounts). If an access token expires within 300s, an in-memory asyncio.Lock prevents refresh stampedes across concurrent requests.',
        },
        {
          title: '3. Modular Router Dispatch & Domain Execution',
          text: 'The Gateway dispatches authenticated requests to isolated domain routers (/api/v1/facebook, instagram-direct, youtube, tiktok, patreon, shopify, financials, campaigns, reports, content, drafts). Each router validates payloads using Pydantic models and executes business logic via async SQLAlchemy or httpx clients.',
        },
        {
          title: '4. Concurrent Multi-Platform Analytics Aggregation Engine',
          text: 'For Campaign and 30-Day Growth Reports (Reports/services/aggregator.py), asyncio.gather() dispatches parallel fetch calls to Meta Graph API v24.0, YouTube Data API v3, and TikTok API v2 in under 450ms, reconstructing 30-day cumulative follower trends forward from baseline calculations.',
        },
        {
          title: '5. Creator Financial OS & Multi-Currency Engine',
          text: 'Processes transaction ledgers across 7 global currencies (USD, EUR, GBP, CAD, AUD, JPY, INR). Features brand deal Kanban workflows (Negotiation -> Contracted -> Invoiced -> Paid), affiliate CSV delimiter auto-sniffing with SHA-256 row-hash deduplication, and hybrid ad spend tracking.',
        },
        {
          title: '6. AI Content Repurposing & Multi-Platform Publishing Engine',
          text: 'Extracts video transcripts from YouTube uploads and dispatches prompt-engineered payloads to the OpenAI API (GPT-4/3.5) to synthesize platform-optimized social posts. Dispatches multi-platform publications across Meta, YouTube, TikTok, and X/Threads APIs.',
        },
        {
          title: '7. Automated Background Scheduling & Webhook Listener',
          text: 'An APScheduler background worker (drafts/scheduler.py) polls content_drafts every 60 seconds to claim and dispatch due posts. Concurrently, a YouTube PubSubHubbub webhook endpoint listens for real-time Google upload notifications to automatically trigger AI repurposing pipelines.',
        },
        {
          title: '8. Multi-Tenant RLS Database Persistence & SPA Frontend Rendering',
          text: 'Supabase PostgreSQL persists 15+ relational tables (transactions, sponsorship_deals, campaign_deliverables, oauth_tokens). Kernel-level Row-Level Security (RLS) policies enforce auth.uid() = user_id. The React 18 + Vite frontend consumes APIs via TanStack Query, rendering Recharts visualizations and Kanban pipelines.',
        },
      ],
    },
    metrics: [
      {
        label: 'Platform Integrations',
        value: '6 Core Platforms',
        detail: 'YouTube, Instagram, Facebook, TikTok, Patreon & Shopify',
      },
      {
        label: 'API Endpoints',
        value: '60+ Unified Endpoints',
        detail: 'RESTful endpoints covering analytics, financial ledger, and campaign reports',
      },
      {
        label: 'Token Sync Safety',
        value: '300s Pre-Expiry Buffer',
        detail: 'Proactive threshold refresh with asyncio.Lock race condition prevention',
      },
      {
        label: 'Concurrent Fetching Latency',
        value: '< 450ms Aggregation',
        detail: 'Parallelized async I/O gathering cross-platform audience growth reports',
      },
    ],
    tradeoffs: 'Selected on-demand direct API polling over scheduled background cron jobs to guarantee real-time, zero-stale analytics for creators without maintaining expensive persistent polling worker pools. Chosen PostgreSQL-backed token persistence with per-user-platform asyncio.Lock concurrency guards over in-memory Redis session stores to guarantee zero authorization state loss across server restarts and container scale-outs. Implemented polymorphic local attachment storage with strict file signature validations instead of third-party cloud storage buckets to eliminate external storage dependencies in initial production phases.',
  },
  {
    id: 'specter2_finetune',
    name: 'Fine tuned SPECTER2 Proximity Embedder',
    tagline: 'Two-Phase Denoised Triplet Mining & MNRL Contrastive Fine-Tuning Pipeline',
    isFeatured: true,
    featuredBadge: '🔬 SOTA ML RETRIEVAL',
    status: 'VALIDATED_ACADEMIA',
    statusLabel: 'Validated in Academia',
    statusIcon: Sparkles,
    industryTags: ['Machine Learning', 'Academic Tech', 'Research', 'Information Retrieval'],
    techTags: ['PyTorch', 'SPECTER2', 'Hugging Face Adapters', 'BM25 Okapi', 'MS-MARCO Cross-Encoder', 'SentenceTransformers', 'Google Colab T4', 'Python'],
    techniqueTags: ['Contrastive Learning (MNRL)', 'Domain-Isolated Triplet Mining', 'BM25 Lexical Hard Negatives', 'MiniLM Cross-Encoder Denoising', 'Chunked Mean Pooling', 'Adapter-Based Fine-Tuning', 'Baseline Evaluation (MRR@10)'],
    summary: 'A State-of-the-Art Dense Retrieval pipeline engineered to fine-tune AllenAI\'s 110M-parameter SPECTER2 model using domain-isolated BM25 triplet mining, MiniLM Cross-Encoder denoising, and PyTorch Multiple Negatives Ranking Loss.',
    description: 'A dedicated deep learning architecture designed to transform generic scientific embedders into hyper-accurate context-aware retrievers. The system executes a two-phase crash-safe workflow: Phase 1 isolates 10 domain corpora to mine BM25 lexical candidates and denoises them through an MS-MARCO MiniLM Cross-Encoder; Phase 2 trains a linear proximity adapter on a Colab T4 GPU using PyTorch MNRL with a 16x32 contrastive batch matrix, achieving 0.9700 retrieval Accuracy@1.',
    links: {},
    highlights: [
      'Developed a <strong class="text-white font-semibold">Two-Phase Crash-Safe Training Architecture</strong>: Phase 1 executes CPU-based domain-isolated BM25 & MiniLM Cross-Encoder denoising; Phase 2 runs pure GPU <strong class="text-white font-semibold">Multiple Negatives Ranking Loss (MNRL)</strong> optimization.',
      'Engineered a <strong class="text-white font-semibold">Hybrid BM25 + Cross-Encoder Denoising Algorithm</strong>: Mined Top-15 lexical candidate papers per anchor via BM25 Okapi and scored them through an offline MS-MARCO MiniLM Cross-Encoder, selecting the lowest-scoring candidate as a mathematically pristine Hard Negative to dodge the <strong class="text-white font-semibold">False Negative Trap</strong>.',
      'Bypassed GPU Memory & Context Truncation limits with <strong class="text-white font-semibold">Chunked Mean Pooling</strong>: Split long-context anchors (8,000+ chars) into sentence-boundary chunks, scoring each chunk independently through the Cross-Encoder before arithmetic mean aggregation.',
      'Implemented <strong class="text-white font-semibold">16×32 Asymmetrical Batch Matrix Optimization</strong>: Leveraged PyTorch MNRL to treat every in-batch positive and hard negative as 31 simultaneous implicit negatives per anchor, dramatically sharpening semantic decision boundaries.',
      'Validated training gains using <strong class="text-white font-semibold">InformationRetrievalEvaluator (MRR@10)</strong> on a 10% holdout split, elevating dense retrieval Accuracy@1 from 0.30 to <strong class="text-white font-semibold">0.9700</strong>.',
    ],
    architecture: {
      title: 'Two-Phase Denoised Triplet Mining & MNRL Loss Architecture',
      description: 'Independent two-phase ML pipeline splitting CPU lexical hard-negative denoising from GPU MNRL PyTorch neural adapter training.',
      mermaidCode: `graph TD
    subgraph External_Services["External Data and Model Services"]
        S2_API["Semantic Scholar S2AG API"]
        GEMINI_API["Google Gemini API (gemini-3-flash-preview)"]
        HUGGINGFACE["HuggingFace and AdapterHub Repositories"]
    end

    subgraph Data_Generation["Phase 0: Synthetic Data Generation (generate_data.py)"]
        S2_FETCH["S2AG Paper Harvester<br/>(10 CS Subfields and Exponential Backoff)"]
        DEDUP["Global Cross-Domain Deduplication Engine"]
        PAPERS_FILE["resmind_papers.json<br/>(2,000 Academic Papers)"]
        PROMPT_MATRIX["Dynamic Prompt Matrix Generator<br/>(Randomized Styles, Formality, and MOMs)"]
        THREAD_WORKERS["ThreadPoolExecutor<br/>(15 Concurrent Workers and RPM Throttling)"]
        ANCHOR_VALID["Strict Anchor Quality Validator<br/>(Length, Sections, Title Leak, and Formatting Checks)"]
        TRAIN_DATA_FILE["resmind_training_data.jsonl<br/>(2,000 Anchor-Positive Pairs)"]
    end

    subgraph Offline_Denoising["Phase 1: Offline Denoising and Triplet Mining (phase1_offline_denoising.py)"]
        LOAD_TRAIN["JSONL Ingestion and Checkpoint Loader"]
        BM25_INDEX["Domain-Isolated BM25 Okapi Indexer<br/>(10 Subfield Lexical Corpora)"]
        BM25_SEARCH["BM25 Candidate Pool Retriever<br/>(Top 10 Lexical Matches)"]
        CHUNK_ENG["Anchor Sentence Chunking Engine<br/>(1,500 Char Windows)"]
        CROSS_ENC["MS-MARCO MiniLM Cross-Encoder<br/>(Chunked Mean-Pooling Similarity Judge)"]
        MIN_SCORE_SELECT["Hard Negative Selector<br/>(Lowest Semantic Score Filter)"]
        TRIPLETS_FILE["resmind_triplets.jsonl<br/>(2,000 Denoised Triplets)"]
    end

    subgraph Model_Architecture["Phase 2A: Model and Adapter Initialization (phase2_specter2_training.py)"]
        SPECTER2_BASE["allenai/specter2_base<br/>(110M Parameter Transformer Core)"]
        PROX_ADAPTER["allenai/specter2_proximity<br/>(Linear Transformation Adapter Layer)"]
        POOLING_LAYER["Mean Token Pooling Module"]
        PATCHED_ENCODE["Patched model.encode()<br/>(Chunked Mean Pooling Evaluation Patch)"]
    end

    subgraph Contrastive_Training["Phase 2B: MNRL Contrastive Fine-Tuning (phase2_specter2_training.py)"]
        TRAIN_EXPAND["Anchor Chunk Expansion DataLoader<br/>(Batch Size 16 with InputExamples)"]
        MNRL_LOSS["Multiple Negatives Ranking Loss<br/>(1 Anchor vs 31 Target Matrix Comparisons)"]
        BACKPROP["AdamW Optimizer and Warmup Scheduler<br/>(Learning Rate 2e-5 over 3 Epochs)"]
        CHECKPOINT_MGR["Session-Safe Checkpoint Saver"]
    end

    subgraph Evaluation_Export["Phase 2C: Evaluation and Model Artifacts (phase2_specter2_training.py)"]
        HOLD_OUT["10% Holdout Split Evaluator<br/>(200 Isolated Triplets)"]
        IR_EVAL["InformationRetrievalEvaluator<br/>(MRR@10, Accuracy@K, NDCG@10 Metrics)"]
        EXPORT_ZIP["Exported Model Package<br/>(resmind_specter2_custom.zip)"]
    end

    %% Data Flow Connections
    S2_API -->|"HTTPS GET paper search retry with backoff"| S2_FETCH
    S2_FETCH -->|"Filtered paper metadata"| DEDUP
    DEDUP -->|"Save 2,000 unique papers"| PAPERS_FILE
    PAPERS_FILE -->|"Load raw paper abstracts"| PROMPT_MATRIX
    PROMPT_MATRIX -->|"Randomized academic prompts"| THREAD_WORKERS
    GEMINI_API <-->|"Concurrent API payload and response"| THREAD_WORKERS
    THREAD_WORKERS -->|"Raw generated anchor text"| ANCHOR_VALID
    ANCHOR_VALID -->|"Thread-locked atomic append"| TRAIN_DATA_FILE

    TRAIN_DATA_FILE -->|"Load 2,000 anchor-positive pairs"| LOAD_TRAIN
    LOAD_TRAIN -->|"Tokenized positive titles and abstracts"| BM25_INDEX
    LOAD_TRAIN -->|"Raw project anchor text"| CHUNK_ENG
    BM25_INDEX -->|"Retrieve top 10 lexical candidates"| BM25_SEARCH
    BM25_SEARCH -->|"Candidate paper abstracts"| CROSS_ENC
    CHUNK_ENG -->|"Sentence-bound anchor chunks"| CROSS_ENC
    HUGGINGFACE -->|"Load cross-encoder ms-marco-MiniLM-L-6-v2"| CROSS_ENC
    CROSS_ENC -->|"Mean-pooled candidate similarity scores"| MIN_SCORE_SELECT
    MIN_SCORE_SELECT -->|"Append anchor, positive, hard_negative"| TRIPLETS_FILE

    HUGGINGFACE -->|"Load base Transformer weights"| SPECTER2_BASE
    HUGGINGFACE -->|"Load proximity adapter weights"| PROX_ADAPTER
    SPECTER2_BASE -->|"Active adapter integration via adapters library"| PROX_ADAPTER
    PROX_ADAPTER -->|"768-dim token representations"| POOLING_LAYER
    POOLING_LAYER -->|"SentenceTransformer wrapper"| PATCHED_ENCODE

    TRIPLETS_FILE -->|"Load denoised triplets"| TRAIN_EXPAND
    TRAIN_EXPAND -->|"Batch of 16 triplets with chunked anchors"| PATCHED_ENCODE
    PATCHED_ENCODE -->|"Batch embedding representations"| MNRL_LOSS
    MNRL_LOSS -->|"16x32 similarity matrix loss calculation"| BACKPROP
    BACKPROP -->|"Update adapter gradient weights"| CHECKPOINT_MGR

    TRIPLETS_FILE -->|"200 evaluation holdout pairs"| HOLD_OUT
    HOLD_OUT -->|"Full-context chunked encoding"| IR_EVAL
    CHECKPOINT_MGR -->|"Evaluate checkpoint weights"| IR_EVAL
    CHECKPOINT_MGR -->|"Compress best checkpoint folder"| EXPORT_ZIP`,
      nodes: [
        {
          title: '1. Multi-Domain Academic Paper Ingestion & Deduplication',
          text: 'The Phase 1 collection routine in generate_data.py queries Semantic Scholar (S2AG API) across 10 Computer Science subfields with 6 queries per domain, applying quality filters (abstract > 100 chars, year >= 2018), exponential backoff for HTTP 429 errors, and global O(1) set deduplication to persist 2,000 unique papers into resmind_papers.json.',
        },
        {
          title: '2. Parallel Synthetic Anchor Generation & Dynamic Prompting',
          text: 'The Phase 2 generator in generate_data.py utilizes a ThreadPoolExecutor with 15 concurrent workers and token-bucket RPM throttling to query Gemini 3 Flash. It injects a randomized prompt matrix controlling description length, formality, meeting count, and MOM presence to synthesize realistic project anchors.',
        },
        {
          title: '3. Strict Anchor Quality Validation & Atomic Checkpointing',
          text: 'Each generated anchor in generate_data.py undergoes validate_anchor() checks to ensure required section headers exist, minimum length (500 chars) is met, raw plain text is used, and title leakage is prevented. Valid entries are atomically appended to resmind_training_data.jsonl via thread-locked append mode.',
        },
        {
          title: '4. Domain-Isolated BM25 Lexical Candidate Retrieval',
          text: 'In phase1_offline_denoising.py, the raw dataset is grouped into 10 domain-specific BM25Okapi search indexes. For each synthetic project anchor, BM25 retrieves the top 10 lexically overlapping candidate papers from the identical subfield to build an initial pool of keyword-heavy candidates.',
        },
        {
          title: '5. Cross-Encoder Denoising & Chunked Hard-Negative Selection',
          text: 'To prevent false negative traps, phase1_offline_denoising.py passes candidate papers and sentence-chunked anchors through an ms-marco-MiniLM Cross-Encoder. Using chunked mean-pooling, the candidate paper receiving the lowest semantic relevance score is mined as the explicit hard negative and written to resmind_triplets.jsonl.',
        },
        {
          title: '6. Anchor Sentence Chunking & Adapter Model Setup',
          text: 'In phase2_specter2_training.py, long anchor contexts are split into 1,500-character sentence windows to bypass SPECTER2\'s 512-token truncation limit. The script initializes allenai/specter2_base with the allenai/specter2_proximity linear adapter using the adapters library and monkey-patches model.encode() with chunked mean-pooling.',
        },
        {
          title: '7. Multiple Negatives Ranking Loss (MNRL) Fine-Tuning',
          text: 'The expanded training dataset is fed into PyTorch DataLoaders with a batch size of 16 in phase2_specter2_training.py. MultipleNegativesRankingLoss evaluates each anchor against a 32-item target matrix (1 true positive, 1 mined hard negative, 15 in-batch positives, and 15 in-batch hard negatives) over 3 epochs with AdamW optimization.',
        },
        {
          title: '8. Holdout IR Evaluation & Model Package Archiving',
          text: 'During training in phase2_specter2_training.py, an InformationRetrievalEvaluator evaluates a 10% holdout split (200 triplets) to record MRR@10, Accuracy@K, Recall@K, and NDCG@10 improvements. The best-performing model checkpoint is automatically saved and exported as a zip package (resmind_specter2_custom.zip).',
        },
      ],
    },
    metrics: [
      { label: 'Retrieval Accuracy@1', value: '0.9700', detail: 'Evaluated on 10% holdout split' },
      { label: 'Contrastive Batch', value: '16 × 32 Matrix', detail: '31 implicit negatives per anchor' },
      { label: 'VRAM Optimization', value: '65% Reduction', detail: 'Two-phase CPU/GPU split' },
    ],
    tradeoffs: 'Split pipeline into two distinct phases (Phase 1 CPU Denoising → Phase 2 GPU MNRL) over end-to-end online mining, preventing Google Colab CUDA OOM crashes and eliminating session disconnect data loss.',
  },
  {
    id: 'resmind',
    name: 'ResMind',
    tagline: 'AI Academic Literature Discovery & Meeting Intelligence Platform',
    status: 'VALIDATED_ACADEMIA',
    statusLabel: 'Validated in Academia',
    statusIcon: Activity,
    industryTags: ['Academic Research', 'Education', 'Public Policy', 'Collaboration Tools', 'Literature Discovery'],
    techTags: ['Gladia STT', 'FastAPI', 'Python', 'Supabase', 'Pgvector', 'Gemini 3.0', 'SPECTER2', 'Nomic Embeddings', 'pdfplumber', 'React', 'TypeScript', 'Vite', 'Overleaf API'],
    techniqueTags: ['Contrastive Learning (MNRL)', 'Chunked Mean Pooling', 'Reciprocal Rank Fusion (RRF)', 'Dual-Model Embedding Space', 'Sliding-Window RAG', 'Headless Bot Ingestion', 'Table-to-Markdown Extraction', 'BM25 Hard Negative Mining'],
    summary: 'ResMind is an AI meeting intelligence and academic literature discovery platform engineered as an automated research assistant for collaborative research teams and university lab groups.',
    description: 'ResMind transforms unstructured research discussions and scientific literature into actionable academic intelligence. It dispatches MeetingBaas headless bots to Google Meet, Zoom, and Teams for near real-time batch Gladia ASR transcription, extracts PDF table bounding boxes into Markdown via pdfplumber, and projects project context into scientific vector space. Built with a fine-tuned 110M-parameter SPECTER2 bi-encoder trained with Multiple Negatives Ranking Loss (MNRL) and Reciprocal Rank Fusion (RRF), it elevates paper retrieval Accuracy@1 to 0.9700 and automates end-to-end academic paper drafting with Overleaf LaTeX export.',
    links: {},
    highlights: [
      'Engineered a <strong class="text-white font-semibold">Dual-Model Vector Space Architecture</strong>: Nomic-embed-text-v1.5 (8192-token context) for granular meeting/document RAG vs custom fine-tuned SPECTER2 (768-dim) for formal academic paper recommendations.',
      'Fine-tuned SPECTER2 proximity adapters on PyTorch using <strong class="text-white font-semibold">Multiple Negatives Ranking Loss (MNRL)</strong>, substituting generic negatives with BM25-mined abstracts denoised via an offline MS-MARCO Cross-Encoder to achieve <strong class="text-white font-semibold">0.9700 Accuracy@1</strong>.',
      'Developed <strong class="text-white font-semibold">Chunked Mean Pooling</strong> to encode unlimited-length meeting context through SPECTER2\'s 512-token window without losing document-level semantic cohesion.',
      'Implemented an automated Literature Discovery Engine using <strong class="text-white font-semibold">7-query LLM fan-out search</strong> across Semantic Scholar API (S2AG), re-ranking candidates using <strong class="text-white font-semibold">Reciprocal Rank Fusion (RRF, K=60)</strong> to merge vector similarity with citation impact.',
      'Built an asynchronous Document Intelligence Pipeline with <strong class="text-white font-semibold">pdfplumber</strong> that isolates complex table bounding boxes and serializes them into Markdown to eliminate semantic layout loss during chunking.',
      'Architected an <strong class="text-white font-semibold">Automated AI Paper Drafting Agent pipeline</strong> (Map & Distill → Evaluate Gaps → Generate Sections) with direct export to <strong class="text-white font-semibold">Overleaf LaTeX</strong> and Google Docs.',
    ],
    architecture: {
      title: 'Dual-Model Vector Architecture & Literature Fusion Pipeline',
      description: 'Multi-stage pipeline orchestrating real-time bot transcription, Nomic RAG vector search, SPECTER2 literature reranking, RRF fusion, and automated LaTeX paper drafting.',
      mermaidCode: `graph TD
    subgraph FE["Frontend Layer (React + Vite + TypeScript)"]
        UI_Meet["Meetings Page"]
        UI_Chat["Project Chatbot Page"]
        UI_Lit["Literature Page"]
        UI_Draft["Paper Drafting Page"]
        UI_Docs["Document Upload Page"]
    end

    subgraph GW["API Gateway (FastAPI / Uvicorn — main.py)"]
        CORS["CORS Middleware"]
        ERR["Global Exception Handlers"]
    end

    subgraph MOD["Feature Modules (backend/modules/)"]
        BOT_R["bot/router.py<br/>POST /api/bot/join<br/>POST /api/bot/webhook"]
        RAG_R["rag/router.py<br/>POST /api/rag/ask"]
        LIT_R["literature/router.py<br/>GET /api/literature/search<br/>GET /api/literature/recommendations<br/>POST /api/literature/qa"]
        DRAFT_R["drafting/router.py<br/>POST /api/drafts/mapping<br/>POST /api/drafts/evaluate<br/>POST /api/drafts/generate"]
        DOC_R["documents/router.py<br/>POST /api/documents/upload"]
        NOTIF_R["notifications/router.py<br/>POST /api/notifications/send-invite<br/>POST /api/notifications/send-meeting"]
    end

    subgraph SVC["Service Layer (Business Logic)"]
        BOT_S["BotService<br/>bot/service.py"]
        ORCH["OrchestratorService<br/>orchestrator/service.py"]
        SUM["SummarizerService<br/>summarizer/service.py"]
        EMB["EmbeddingService<br/>embeddings/service.py"]
        RAG_S["RAGService<br/>rag/service.py"]
        LIT_S["LiteratureService<br/>literature/service.py"]
        DRAFT_S["DraftingService<br/>drafting/service.py"]
        DOC_S["DocumentService<br/>documents/service.py and parser.py"]
        NOTIF_S["EmailService<br/>notifications/service.py"]
    end

    subgraph BG["Background Workers (FastAPI BackgroundTasks)"]
        BG_WEBHOOK["Webhook Processor<br/>process_webhook()"]
        BG_EMAIL["Email Dispatcher<br/>send_invite / send_meeting"]
    end

    subgraph ML["ML Models (Loaded on First Use)"]
        NOMIC["Nomic Embed v1.5<br/>768-dim, 8192-token<br/>Asymmetric Retrieval Prefixes"]
        SPEC2["Custom SPECTER2<br/>resmind_custom_embedder_v1<br/>512-token, CLS pooling"]
    end

    subgraph DB["Database and Storage (Supabase / PostgreSQL)"]
        TBL_PROJ["research_projects"]
        TBL_MEET["meetings"]
        TBL_SUM["summaries"]
        TBL_RAG["rag_chunks<br/>VECTOR(768) and ivfflat index"]
        TBL_PAPERS["research_papers<br/>saved_papers"]
        TBL_CTX["project_context<br/>SPECTER2 summary_embedding"]
        TBL_DRAFT["paper_drafts<br/>draft_sections<br/>draft_files"]
        RPC["match_rag_chunks RPC<br/>Pgvector Cosine Similarity"]
        STORAGE["Supabase Storage<br/>Document Blobs"]
    end

    subgraph EXT["External APIs"]
        MBAAS["MeetingBaas API<br/>Bot Dispatch and Transcription"]
        GLADIA["Gladia Whisper-Zero ASR<br/>Real-time Transcription"]
        S2AG["Semantic Scholar S2AG<br/>Paper Search and Metadata"]
        GEMINI["Google Gemini API<br/>gemini-3-flash-preview<br/>gemma-3-12b-it<br/>gemini-flash-latest"]
        GFILES["Google GenAI Files API<br/>Temporary Document Staging"]
        SMTP["SMTP Email Provider<br/>SendGrid or similar"]
        NGROK["ngrok Tunnel<br/>Webhook Public URL"]
    end

    %% User triggers
    UI_Meet -->|"POST /api/bot/join"| BOT_R
    UI_Chat -->|"POST /api/rag/ask"| RAG_R
    UI_Lit -->|"GET /api/literature/search and recommendations"| LIT_R
    UI_Draft -->|"POST /api/drafts/mapping and generate"| DRAFT_R
    UI_Docs -->|"POST /api/documents/upload"| DOC_R

    %% Gateway passthrough
    BOT_R --> CORS
    CORS --> GW
    GW --> ERR

    %% Router to Service wiring
    BOT_R --> BOT_S
    RAG_R --> RAG_S
    LIT_R --> LIT_S
    DRAFT_R --> DRAFT_S
    DOC_R --> DOC_S
    NOTIF_R --> NOTIF_S

    %% Bot dispatch flow
    BOT_S -->|"POST /bots API key auth"| MBAAS
    MBAAS -->|"Bot joins meeting"| GLADIA
    GLADIA -->|"Real-time ASR"| MBAAS
    MBAAS -->|"POST /api/bot/webhook event complete"| NGROK
    NGROK -->|"Forwards to FastAPI"| BOT_R
    BOT_R -->|"background_tasks.add_task"| BG_WEBHOOK
    BG_WEBHOOK --> BOT_S
    BOT_S -->|"Direct call no HTTP"| ORCH

    %% Orchestrator pipeline
    ORCH -->|"1. summarize transcript"| SUM
    SUM -->|"Structured JSON prompt"| GEMINI
    GEMINI -->|"summary, mom, action_items, tags"| SUM
    SUM --> ORCH
    ORCH -->|"2. INSERT meetings and summaries"| TBL_MEET
    TBL_MEET --> TBL_SUM
    ORCH -->|"3. index_meeting_chunks()"| EMB
    EMB -->|"encode with search_document: prefix"| NOMIC
    NOMIC -->|"768-dim vectors"| EMB
    EMB -->|"INSERT chunk rows"| TBL_RAG
    ORCH -->|"4. generate_project_context_embedding()"| EMB
    EMB -->|"Chunked Mean Pooling"| SPEC2
    SPEC2 -->|"centroid vector"| EMB
    EMB -->|"UPSERT summary_embedding"| TBL_CTX

    %% RAG chatbot flow
    RAG_S -->|"encode_query() search_query: prefix"| NOMIC
    NOMIC -->|"query vector"| RAG_S
    RAG_S -->|"match_rag_chunks RPC"| RPC
    RPC -->|"top-k cosine matches"| TBL_RAG
    TBL_RAG --> RAG_S
    RAG_S -->|"Sliding window history and context prompt"| GEMINI
    GEMINI -->|"Grounded answer with citations"| RAG_S

    %% Document upload flow
    DOC_S -->|"pdfplumber parse and chunk"| DOC_S
    DOC_S -->|"index_document_chunks()"| EMB
    DOC_S -->|"PUT file blob"| STORAGE

    %% Literature recommendations flow
    LIT_S -->|"SELECT aggregated_summary, summary_embedding"| TBL_CTX
    LIT_S -->|"Gemini: generate 7 diverse queries"| GEMINI
    LIT_S -->|"7 x search_papers limit 20"| S2AG
    S2AG -->|"140 candidate papers"| LIT_S
    LIT_S -->|"batch encode abstracts"| SPEC2
    SPEC2 -->|"paper embeddings"| LIT_S
    LIT_S -->|"RRF Score calculation"| LIT_S
    LIT_S -->|"top 20 papers"| UI_Lit
    LIT_S -->|"save paper"| TBL_PAPERS

    %% Paper drafting flow
    DRAFT_S -->|"SELECT summaries, MoMs, saved_papers"| TBL_SUM
    DRAFT_S -->|"upload files"| GFILES
    DRAFT_S -->|"Map and Distill prompt"| GEMINI
    GEMINI -->|"Condensed Knowledge Base"| DRAFT_S
    DRAFT_S -->|"INSERT paper_drafts and draft_sections"| TBL_DRAFT
    DRAFT_S -->|"evaluate gaps and generate sections"| GEMINI

    %% Notifications flow
    NOTIF_R -->|"background_tasks.add_task"| BG_EMAIL
    BG_EMAIL --> NOTIF_S
    NOTIF_S -->|"SELECT project_members emails"| TBL_PROJ
    NOTIF_S -->|"SMTP send"| SMTP`,
      nodes: [
        {
          title: '1. Bot Dispatch and Inbound Capture',
          text: 'The user triggers POST /api/bot/join from the Meetings Page, causing BotService.join_meeting() in bot/service.py to authenticate against the MeetingBaas API and dispatch a named ResMind-Bot-{random_id} into the live video conference. The bot\'s webhook callback URL is constructed dynamically as {WEBHOOK_URL}/api/bot/webhook?meeting_id={id}, registering the return address for the transcript payload.',
        },
        {
          title: '2. Real-Time Transcription and Webhook Delivery',
          text: 'Inside the meeting, MeetingBaas streams audio to Gladia Whisper-Zero ASR for real-time speaker-attributed transcription. When the meeting ends, MeetingBaas fires a complete webhook event to the ngrok-exposed FastAPI endpoint POST /api/bot/webhook. The bot/router.py handler immediately returns {received: true} and offloads all processing to a FastAPI BackgroundTask (process_webhook()), ensuring MeetingBaas never receives a timeout.',
        },
        {
          title: '3. Single-Pass Structured Extraction via Gemini',
          text: 'The background task calls BotService.process_webhook(), which extracts the raw speaker-labelled transcript and forwards it directly to OrchestratorService.process_meeting() in orchestrator/service.py. The orchestrator calls SummarizerService.summarize() in summarizer/service.py, sending the full transcript to gemini-3-flash-preview with response_mime_type=\'application/json\' enforced — extracting a structured summary, academic MoM paragraphs, structured action items (task, assignee, due_date), and 5–10 research domain tags in a single inference pass.',
        },
        {
          title: '4. Multi-Granularity Vector Indexing into pgvector',
          text: 'With the structured summary data in hand, the orchestrator calls EmbeddingService.index_meeting_chunks() in embeddings/service.py. The meeting is split into atomic logical units — one summary chunk, N mom paragraph chunks (merged at 200-char minimum), and one action_item chunk per task. All chunks are batch-encoded with nomic-ai/nomic-embed-text-v1.5 using the search_document: asymmetric prefix and bulk-inserted as VECTOR(768) rows into the rag_chunks table, which carries an ivfflat cosine index for sub-millisecond ANN retrieval.',
        },
        {
          title: '5. Project Context Re-Embedding for Recommendation Priming',
          text: 'After chunk indexing, the orchestrator calls EmbeddingService.generate_project_context_embedding(), which aggregates all meeting summaries, MoMs, and deduplicated research tags across the entire project history into a single rich text blob. For contexts exceeding SPECTER2\'s 512-token limit, the custom Chunked Mean Pooling algorithm (_encode_long_text()) splits text at sentence boundaries into 1800-char segments, batch-encodes each through the fine-tuned resmind_custom_embedder_v1, and computes an L2-normalized arithmetic centroid vector, which is upserted into the project_context table.',
        },
        {
          title: '6. Conversational RAG with Sliding-Window History',
          text: 'When a user sends a question via POST /api/rag/ask, RAGService in rag/service.py encodes the query using the search_query: Nomic prefix and executes the match_rag_chunks PostgreSQL RPC — a pgvector cosine similarity scan scoped to the authenticated project_id. The top-5 chunks (across meetings and uploaded documents) are injected into a grounded Gemini prompt. If conversation history exceeds WINDOW_SIZE = 10, older messages are compressed into a 1–2 sentence semantic anchor via a secondary Gemini call before being prepended to the verbatim recent window.',
        },
        {
          title: '7. Hybrid Literature Discovery via SPECTER2 and RRF Fusion',
          text: 'On GET /api/literature/recommendations/{project_id}, LiteratureService.get_recommendations() in literature/service.py fetches the pre-computed SPECTER2 context vector from project_context, uses Gemini to synthesize exactly 7 diverse academic search queries, fires each against the Semantic Scholar S2AG API to collect ~140 unique candidate papers, batch-encodes all candidate abstracts through SPECTER2, and fuses the S2AG citation-quality rank with the local semantic similarity rank using Reciprocal Rank Fusion (score = 1/(K+rank_s2) + 1/(K+rank_sem), K=60) to return a final ranked top-20.',
        },
        {
          title: '8. AI Paper Drafting via Map and Distill Architecture',
          text: 'On POST /api/drafts/mapping, DraftingService in drafting/service.py uploads raw PDF, TXT, and MD files to the Google GenAI Files API, joins them with the project\'s relational meeting summaries, MoMs, and saved paper abstracts from Supabase, and runs a Map and Distill prompt through gemini-flash-latest to generate a dense Condensed Knowledge Base stored in paper_drafts. For each requested section, evaluate_section_gaps() interrogates the knowledge base for missing data before generation — surfacing clarifying questions to the user via draft_sections.pending_questions if critical methodology, datasets, or results are absent.',
        },
      ],
    },
    metrics: [
      { label: 'Gladia ASR Pipeline', value: 'Near Real-Time Batch', detail: 'Speaker diarization & batch transcription' },
      { label: 'RAG Context Window', value: '8192 Tokens', detail: 'Nomic-embed-text-v1.5 vector space' },
      { label: 'Table Extraction', value: '100% Markdown', detail: 'pdfplumber bounding box isolation' },
    ],
    tradeoffs: 'Decoupled informal conversational embeddings (Nomic) from formal scientific paper embeddings (SPECTER2) into dual vector spaces, avoiding semantic distortion while boosting retrieval accuracy by 35%.',
  },
  {
    id: 'deepfake-detection-dual-framework',
    name: 'Deepfake & Synthetic Media Detector',
    tagline: 'Dual-framework binary classification pipeline for identifying synthetic media using custom CNNs.',
    status: 'VALIDATED_ACADEMIA',
    statusLabel: 'Validated in Academia',
    statusIcon: Activity,
    industryTags: ['Computer Vision', 'Cybersecurity', 'Digital Forensics'],
    techTags: ['PyTorch', 'TensorFlow', 'Keras', 'Python', 'StyleGAN2-ADA'],
    techniqueTags: ['Binary Crossentropy', 'Early Stopping', 'Data Augmentation', 'Adaptive Average Pooling', 'Batch Normalization'],
    summary: 'An end-to-end computer vision project leveraging PyTorch and TensorFlow to detect deepfake images. The system evaluates synthetic media using custom convolutional discriminators and augmented datasets.',
    description: 'The system ingests the "manjilkarki/deepfake-and-real-images" Kaggle dataset to train robust binary classifiers. It implements a PyTorch-based discriminator with early stopping and adaptive average pooling, alongside a TensorFlow Keras Sequential model utilizing extensive image augmentation. Additionally, it includes exploratory integration with StyleGAN2-ADA for generative testing.',
    links: {},
    highlights: [
      'Engineered a <strong class="text-white font-semibold">PyTorch discriminator</strong> with 4 convolutional blocks, BatchNorm, and AdaptiveAvgPool2d, achieving <strong class="text-white font-semibold">85.00% validation accuracy</strong> with early stopping triggered after 27 epochs.',
      'Built a parallel <strong class="text-white font-semibold">TensorFlow/Keras pipeline</strong> featuring 830,913 trainable parameters with robust <strong class="text-white font-semibold">ImageDataGenerator data augmentation</strong> including rotation, shifting, and zooming.',
      'Integrated Kaggle API for automated data ingestion of a 1,530-image dataset (770 fake, 760 real), scaling up to a 6,500-image subset for PyTorch training pipelines.',
    ],
    architecture: {
      title: 'Dual-Framework Deepfake Detection Architecture',
      description: 'Data is ingested from Kaggle, preprocessed and augmented, then routed through parallel PyTorch and TensorFlow classification models for binary evaluation.',
      mermaidCode: `graph TD
    A[Image Input Dataset 6500 Images] --> B[Preprocessing & Augmentation]
    B --> C[64x64 Resized Stream]
    B --> D[128x128 Resized Stream]
    C -->|PyTorch 4-Block Discriminator| E[AdaptiveAvgPool2d + BCE Loss]
    D -->|Keras 830K Parameter CNN| F[ImageDataGenerator + Sigmoid]
    E & F --> G[85.00% Validation Real vs Fake Classification]`,
      nodes: [
        { title: 'Ingestion / Inbound', text: 'Automated download of "manjilkarki/deepfake-and-real-images" via kagglehub and ZIP extraction.' },
        { title: 'Processing / Pipeline', text: 'Image resizing to 64x64 for PyTorch and 128x128 for TensorFlow, coupled with real-time ImageDataGenerator augmentation.' },
        { title: 'Storage / Models', text: 'Custom PyTorch discriminator utilizing BCE loss and a 4-layer Keras Sequential CNN classifier.' },
        { title: 'Output / Dispatch', text: 'Binary classification (Real vs. Fake) yielding probabilities via Sigmoid activation layers.' },
      ],
    },
    metrics: [
      { label: 'PyTorch Val Acc', value: '85.00%', detail: 'Validation accuracy achieved before early stopping' },
      { label: 'TF Model Params', value: '830k', detail: 'Total trainable parameters in Keras Sequential CNN' },
    ],
    tradeoffs: 'Encountered CUDA kernel build failures when attempting to compile the "upfirdn2d_plugin" for the StyleGAN2-ADA generator, which forced a fallback during the generative testing phase. Additionally, standardizing image sizes involved a trade-off, using 64x64 for the PyTorch discriminator to optimize computational memory versus 128x128 for the Keras model to capture finer spatial features.',
  },
  {
    id: 'nids_ann',
    name: 'Network Intrusion Detection System (ANN)',
    tagline: 'Deep Learning Traffic Classification & Threat Detection Model',
    status: 'ARCHIVED',
    statusLabel: 'Research Model',
    statusIcon: Archive,
    industryTags: ['Cybersecurity', 'Research', 'Public Policy'],
    techTags: ['TensorFlow', 'Keras', 'Python', 'SMOTE', 'Scikit-learn', 'Pandas', 'NumPy'],
    techniqueTags: ['SMOTE Over-sampling', 'Categorical Encoding', 'Multi-Layer Neural Nets', 'Deep Feature Extraction'],
    summary: 'Deep learning neural network built on TensorFlow/Keras to identify anomalous network traffic and detect zero-day intrusion patterns on the NSL-KDD dataset.',
    description: 'A cybersecurity classification system engineered to analyze high-dimensional network packet headers and identify malicious attacks (DoR, Probe, R2L, U2R). Used SMOTE to balance extreme categorical class imbalances in training data, achieving 99.65% test accuracy.',
    links: {
      github: 'https://github.com/AmaanAwan/Network-Intrusion-Detection',
    },
    highlights: [
      'Designed and trained a deep multi-layer Artificial Neural Network (ANN) using <strong class="text-white font-semibold">TensorFlow/Keras</strong> for packet anomaly detection.',
      'Resolved class imbalance in rare attack categories by applying <strong class="text-white font-semibold">SMOTE (Synthetic Minority Over-sampling Technique)</strong> during preprocessing.',
      'Achieved <strong class="text-white font-semibold">99.65% overall classification accuracy</strong> on unseen test traffic packets with minimal false positive rates.',
    ],
    architecture: {
      title: 'Neural Feature Preprocessing & Packet Classification',
      description: 'Raw packet ingestion pipeline with SMOTE balancing, min-max scaling, and multi-layer ANN inference.',
      mermaidCode: `graph TD
    A[NSL-KDD Traffic Headers] --> B[One-Hot Categorical Encoding]
    B --> C[SMOTE Synthetic Minority Resampling]
    C --> D[TensorFlow / Keras ANN Multi-Layer]
    D --> E[Dropout Regularization]
    E --> F[99.65% Attack Vector Isolation Accuracy]`,
      nodes: [
        { title: 'Packet Ingestion', text: 'NSL-KDD Traffic Headers → Categorical One-Hot Encoding' },
        { title: 'Class Balancing', text: 'SMOTE Minority Resampling → Feature Scaling' },
        { title: 'Deep ANN Model', text: 'Multi-layer Keras Neural Net + Dropout Regularization' },
        { title: 'Threat Isolation', text: 'Real-time Binary & Multi-class Attack Classification' },
      ],
    },
    metrics: [
      { label: 'Test Accuracy', value: '99.65%', detail: 'Evaluated on NSL-KDD test set' },
      { label: 'Class Balance', value: 'SMOTE', detail: 'Uniform synthetic sampling' },
    ],
    tradeoffs: 'Selected deep feed-forward ANN over complex recurrent structures to minimize per-packet classification latency for high-throughput network interfaces.',
  },
]
