import { useState } from 'react'
import { GraduationCap, Award, Sparkles, ChevronDown, ChevronUp, Users, Video, Code, Terminal, Layers, CheckCircle2 } from 'lucide-react'

const SKILL_CATEGORIES = [
  {
    id: 'ai-ml',
    title: 'Core AI & ML Methodologies',
    icon: Sparkles,
    badgeColor: 'text-[#00FF88] bg-[#00FF88]/10 border-[#00FF88]/20',
    skills: [
      { name: 'Large Language Models (LLMs)', detail: 'Prompt engineering, structured JSON outputs, function tool-calling' },
      { name: 'RAG & GRAG Pipelines', detail: 'Dense retrieval, hybrid search, sliding-window context compression' },
      { name: 'Agentic Workflows', detail: 'Multi-step reasoning loops, autonomous critique agents, tool orchestration' },
      { name: 'Model Fine-Tuning', detail: 'PyTorch bi-encoder training, SPECTER2 proximity adapters, MNRL loss' },
      { name: 'Contrastive Learning (MNRL)', detail: 'Hard-negative mining with BM25 & MS-MARCO Cross-Encoder denoising' },
      { name: 'Vector Embeddings & RRF', detail: 'Reciprocal Rank Fusion (K=60) combining sparse and dense scores' },
      { name: 'Unsupervised Clustering', detail: 'K-Means audio classification, MFCC extraction, t-SNE visualization' },
      { name: 'Data Balancing & Prep', detail: 'SMOTE synthetic resampling for extreme categorical imbalances' },
    ],
  },
  {
    id: 'backend-db',
    title: 'Backend Infrastructure & Database Systems',
    icon: Layers,
    badgeColor: 'text-[#7DD3FC] bg-sky-500/10 border-sky-500/20',
    skills: [
      { name: 'Python & FastAPI', detail: 'Asynchronous REST APIs, BackgroundTasks queues, Pydantic data schemas' },
      { name: 'Supabase & PostgreSQL', detail: 'Pgvector semantic search, RLS policies, DB state machine row locking' },
      { name: 'Concurrency Guard Mutex', detail: 'Asyncio.Lock token stores preventing OAuth refresh race conditions' },
      { name: 'Secure Webhook Ingestion', detail: 'Google PubSubHubbub SHA256 HMAC verification & XML bounds guard' },
      { name: 'Transactional Schedulers', detail: 'APScheduler background workers with optimistic row locking' },
      { name: 'Node.js & Express', detail: 'Middleware pipelines, event-driven web services' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend UI Development & Web Apps',
    icon: Code,
    badgeColor: 'text-[#D8B4FE] bg-purple-500/10 border-purple-500/20',
    skills: [
      { name: 'React.js & Vite', detail: 'Modern React 19 component architecture, custom hooks, Tailwind CSS v4' },
      { name: 'Next.js Framework', detail: 'Serverless web application architecture, API routes, SSR/SSG' },
      { name: 'TypeScript', detail: 'Strict type safety, custom interface definitions, async payloads' },
      { name: 'Real-Time AI UIs', detail: 'Streaming token outputs, interactive terminal emulators, dynamic glass modals' },
    ],
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning & ML Libraries',
    icon: Terminal,
    badgeColor: 'text-[#FDE047] bg-yellow-500/10 border-yellow-500/20',
    skills: [
      { name: 'PyTorch & Hugging Face', detail: 'Custom neural net layers, SPECTER2, Transformers, tokenizers' },
      { name: 'TensorFlow & Keras', detail: 'Deep feed-forward neural nets for intrusion detection (NSL-KDD)' },
      { name: 'Scikit-Learn & OpenCV', detail: 'Feature extraction, regression models, image preprocessing' },
      { name: 'Data Science Stack', detail: 'Pandas, NumPy, Matplotlib, Librosa audio feature processing' },
      { name: 'Document Parsing', detail: 'pdfplumber bounding box extraction & Markdown serialization' },
      { name: 'Google Cloud ADK', detail: 'Agent Development Kit framework & LlamaIndex orchestration' },
    ],
  },
  {
    id: 'devops-cloud',
    title: 'DevOps, Cloud & Production Tools',
    icon: CheckCircle2,
    badgeColor: 'text-[#6EE7B7] bg-emerald-500/10 border-emerald-500/20',
    skills: [
      { name: 'Google Cloud Platform', detail: 'Cloud Functions, Vertex AI Studio, PubSubHubbub webhooks' },
      { name: 'Docker & Containers', detail: 'Containerization, reproducible deployment environments' },
      { name: 'API Guardian Resilience', detail: 'Tenacity exponential backoff retry decorators for LLM APIs' },
      { name: 'Git & CI/CD Pipelines', detail: 'Version control, automated linting, deployment workflows' },
      { name: 'OAuth 2.0 Integration', detail: 'Multi-platform user auth (Meta, YouTube, X) with refresh tokens' },
    ],
  },
]

export default function EducationView({ _onNavigate }) {
  // Skill accordion collapse/expand state
  const [expandedCategories, setExpandedCategories] = useState({
    'ai-ml': true,
    'backend-db': true,
    'frontend': false,
    'deep-learning': false,
    'devops-cloud': false,
  })

  const isAllExpanded = Object.values(expandedCategories).every(Boolean)

  const toggleCategory = (id) => {
    setExpandedCategories(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const toggleAll = () => {
    const nextState = !isAllExpanded
    const updated = {}
    SKILL_CATEGORIES.forEach(c => { updated[c.id] = nextState })
    setExpandedCategories(updated)
  }

  return (
    <div className="view-enter min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12">

      {/* View Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto pt-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00FF88]/10 text-[#00FF88] border border-[#00FF88]/20 text-xs font-mono">
          <Sparkles size={14} />
          <span>KNOWLEDGE BASE, CO-CURRICULARS &amp; SKILLS</span>
        </div>
        <h1 className="font-serif italic text-4xl sm:text-6xl text-white font-normal leading-tight">
          Education &amp; Technical Skills
        </h1>
        <p className="font-sans text-sm sm:text-base text-[#A0ABA5]">
          Academic background, leadership initiatives, certifications, and expandable engineering skill sets.
        </p>
      </div>

      {/* ============================================================ */}
      {/* TWO COLUMN GRID: ACADEMICS/CO-CURRICULARS (LEFT) vs CERTS (RIGHT) */}
      {/* ============================================================ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* LEFT COLUMN: Academic Degree + Co-Curriculars Card */}
        <div className="space-y-6">

          {/* Academic Degree Card */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6 border border-white/10 shadow-xl">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="p-2.5 rounded-2xl bg-[#00FF88]/10 text-[#00FF88] border border-[#00FF88]/20">
                <GraduationCap size={22} />
              </div>
              <div>
                <span className="text-xs font-mono text-[#00FF88] font-bold block">// ACADEMIC DEGREE</span>
                <h2 className="text-xl font-bold text-white font-sans">COMSATS University Islamabad</h2>
                <span className="text-xs text-[#A0ABA5] font-mono">Attock Campus</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="inline-block px-3 py-1 rounded-full bg-[#00FF88]/15 border border-[#00FF88]/30 text-[#00FF88] font-mono text-xs font-bold">
                B.S. in Artificial Intelligence (2022 — June 2026)
              </div>

              <div>
                <span className="text-xs font-mono text-[#808C86] block mb-1">RELEVANT COURSEWORK:</span>
                <p className="text-xs text-[#D0D8D4] leading-relaxed font-sans">
                  Machine Learning Fundamentals, Artificial Neural Networks, Deep Learning, Statistics &amp; Probability, Knowledge Representation &amp; Reasoning, NLP, Computer Vision, Marketing, Calculus &amp; Analytical Geometry.
                </p>
              </div>
            </div>
          </div>

          {/* Co-Curriculars & Leadership Card (Right Below Academic Degree) */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-5 border border-white/10 shadow-xl">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="p-2.5 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                <Users size={22} />
              </div>
              <div>
                <span className="text-xs font-mono text-[#D8B4FE] font-bold block">// LEADERSHIP &amp; COMMUNITY</span>
                <h2 className="text-xl font-bold text-white font-sans">Co-Curriculars &amp; Initiatives</h2>
              </div>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-[#D0D8D4] font-sans">
              
              {/* initiative 1: builtby.amaan */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white flex items-center gap-1.5">
                    <Video size={14} className="text-[#00FF88]" />
                    @builtby.amaan
                  </span>
                  <span className="text-[11px] font-mono text-[#00FF88] px-2 py-0.5 rounded-full bg-[#00FF88]/10">Short-Form Content</span>
                </div>
                <p className="text-xs text-[#A0ABA5] leading-relaxed">
                  Writing, scripting, and producing technical builder mindsets, micro-SaaS breakdowns, and AI engineering insights for an organic digital audience.
                </p>
              </div>

              {/* initiative 2: GDGoC COMSATS Attock */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white flex items-center gap-1.5">
                    <Users size={14} className="text-[#7DD3FC]" />
                    Google Developers Group on Campus
                  </span>
                  <span className="text-[11px] font-mono text-[#7DD3FC] px-2 py-0.5 rounded-full bg-sky-500/10">Co-Lead</span>
                </div>
                <p className="text-xs text-[#A0ABA5] leading-relaxed">
                  Leading a 50-member student developer network at COMSATS Attock. Organized nationwide &quot;For the Love of AI&quot; event series and represented campus at DevFest Islamabad, Peshawar &amp; Google I/O Extended.
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Certifications & Licenses Card */}
        <div className="space-y-6">

          <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-5 border border-white/10 shadow-xl h-full flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="p-2.5 rounded-2xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
                  <Award size={22} />
                </div>
                <div>
                  <span className="text-xs font-mono text-[#7DD3FC] font-bold block">// PROFESSIONAL VERIFICATION</span>
                  <h2 className="text-xl font-bold text-white font-sans">Certifications &amp; Licenses</h2>
                </div>
              </div>

              <ul className="space-y-3 font-sans text-xs text-[#D0D8D4]">
                {[
                  { title: 'Develop Agents with Agent Development Kit (ADK)', issuer: 'Google Cloud', date: 'Jun 2026' },
                  { title: 'Generative AI Explorer: Vertex AI', issuer: 'Google Cloud', date: 'Feb 2025' },
                  { title: 'AI Security and Risk Management', issuer: 'DataCamp', date: 'Jan 2025' },
                  { title: 'Microsoft Certified: Azure AI Fundamentals (AI-900)', issuer: 'Microsoft', date: 'May 2024' },
                  { title: 'Machine Learning Specialization', issuer: 'Stanford Online / DeepLearning.AI', date: 'Feb 2024' },
                ].map((cert, idx) => (
                  <li key={idx} className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 transition-all">
                    <div>
                      <span className="font-semibold text-white text-sm block">{cert.title}</span>
                      <span className="text-[#808C86] font-mono text-xs">{cert.issuer}</span>
                    </div>
                    <span className="text-xs font-mono text-[#00FF88] font-bold whitespace-nowrap bg-[#00FF88]/10 px-2.5 py-1 rounded-full border border-[#00FF88]/20">
                      {cert.date}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Verification Note */}
            <div className="pt-4 border-t border-white/10 text-xs font-mono text-[#808C86] flex items-center gap-2">
              <CheckCircle2 size={14} className="text-[#00FF88]" />
              <span>All certifications verified via official provider credentials.</span>
            </div>
          </div>

        </div>

      </div>

      {/* ============================================================ */}
      {/* EXPANDABLE SKILLS SECTION (BELOW CARDS)                      */}
      {/* ============================================================ */}
      <div className="space-y-6 pt-4">
        
        {/* Section Control Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="text-xs font-mono text-[#00FF88] font-bold block">// SYSTEM CAPABILITIES &amp; TECH MATRIX</span>
            <h2 className="font-serif italic text-2xl sm:text-3xl text-white font-normal">
              Technical Skill Matrix
            </h2>
          </div>

          <button
            onClick={toggleAll}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/15 text-xs font-mono text-white hover:bg-white/10 transition-colors cursor-pointer w-fit"
          >
            <span>{isAllExpanded ? 'Collapse All Categories' : 'Expand All Categories'}</span>
            {isAllExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>

        {/* Expandable Category Accordions */}
        <div className="space-y-4">
          {SKILL_CATEGORIES.map(category => {
            const Icon = category.icon
            const isExpanded = expandedCategories[category.id]

            return (
              <div 
                key={category.id} 
                className="glass-panel rounded-3xl border border-white/10 overflow-hidden transition-all shadow-lg"
              >
                {/* Accordion Toggle Header */}
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="w-full p-5 sm:p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className={`p-2 rounded-xl border text-xs font-mono ${category.badgeColor}`}>
                      <Icon size={18} />
                    </span>
                    <h3 className="font-sans font-bold text-base sm:text-lg text-white">
                      {category.title}
                    </h3>
                    <span className="text-xs font-mono text-[#808C86] hidden sm:inline">
                      ({category.skills.length} skills indexed)
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono text-[#A0ABA5]">
                    <span>{isExpanded ? 'Hide' : 'Expand'}</span>
                    {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </div>
                </button>

                {/* Expanded Skill Grid */}
                {isExpanded && (
                  <div className="p-6 pt-2 border-t border-white/10 bg-[#080D0B] animate-fadeIn">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {category.skills.map((skill, idx) => (
                        <div 
                          key={idx} 
                          className="p-3.5 rounded-2xl bg-white/5 border border-white/5 hover:border-white/15 transition-all space-y-1"
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-[#00FF88] font-mono text-xs">▸</span>
                            <span className="font-sans font-semibold text-sm text-white">{skill.name}</span>
                          </div>
                          <p className="text-xs text-[#A0ABA5] font-sans pl-4 leading-relaxed">
                            {skill.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            )
          })}
        </div>

      </div>

    </div>
  )
}
