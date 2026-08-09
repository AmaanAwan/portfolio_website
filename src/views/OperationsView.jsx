import { ArrowLeft, Briefcase, Code, Users } from 'lucide-react'

const TIMELINE_ENTRIES = [
  {
    tag: 'VENTURE_STRATEGIST',
    icon: Briefcase,
    company: 'Agile & Metric',
    period: 'Jun 2026 — Present',
    description:
      'Acting as the sole technical anchor and product strategist for a micro-SaaS incubation lab. Architecting modular multi-agent orchestration frameworks (LangChain, Google Cloud ADK). Designing data-driven market viability filters to screen product hypotheses and executing a structured "Build in Public" distribution strategy.',
  },
  {
    tag: 'ENGINEERING',
    icon: Code,
    company: 'RezinX',
    period: 'Mar 2026 — Present',
    description:
      'Full-Stack AI Engineer. Engineered the end-to-end architecture of CreatorsFlow. Led technical project management of core analytics modules and served as the direct point of contact for early-stage clients. Conducted comparative benchmark testing of third-party LLMs.',
  },
  {
    tag: 'LEADERSHIP',
    icon: Users,
    company: 'GDGoC COMSATS Attock',
    period: 'Oct 2025 — Present',
    description:
      'Co-Lead. Directing a network of 50 team members executing strategic educational programming. Conceptualized and hosted the "For the Love of AI" event series teaching student developers how to build rapid AI prototypes.',
  },
]

const SKILLS_JSON = {
  Core_Infrastructure: ['Python', 'FastAPI', 'React', 'Next.js', 'Docker', 'Vercel'],
  AI_Layer: [
    'RAG Pipelines',
    'Agent Development Kits',
    'Vector Embeddings',
    'LangChain',
    'OpenAI API',
    'Gemini API',
  ],
  Data_State: ['Supabase (PostgreSQL/pgvector)', 'Redis'],
  Methodologies: [
    'Contrastive Learning',
    'Unsupervised Clustering',
    'Hybrid Search (RRF)',
    'Venture Validation Frameworks',
  ],
}

function JsonRenderer({ data }) {
  const renderValue = (value, indent = 2) => {
    if (Array.isArray(value)) {
      return (
        <>
          <span className="json-bracket">[</span>
          {value.map((item, i) => (
            <span key={i}>
              {'\n' + ' '.repeat(indent + 2)}
              <span className="json-string">&quot;{item}&quot;</span>
              {i < value.length - 1 && <span className="json-colon">,</span>}
            </span>
          ))}
          {'\n' + ' '.repeat(indent)}
          <span className="json-bracket">]</span>
        </>
      )
    }
    return <span className="json-string">&quot;{String(value)}&quot;</span>
  }

  const entries = Object.entries(data)

  return (
    <pre className="json-block rounded-none">
      <code>
        <span className="json-bracket">{'{'}</span>
        {entries.map(([key, value], i) => (
          <span key={key}>
            {'\n  '}
            <span className="json-key">&quot;{key}&quot;</span>
            <span className="json-colon">: </span>
            {renderValue(value, 2)}
            {i < entries.length - 1 && <span className="json-colon">,</span>}
          </span>
        ))}
        {'\n'}
        <span className="json-bracket">{'}'}</span>
      </code>
    </pre>
  )
}

function TimelineEntry({ entry, isLast }) {
  const Icon = entry.icon

  return (
    <div className="relative pl-10 pb-12">
      {/* Timeline line */}
      {!isLast && <div className="timeline-line" />}

      {/* Timeline dot */}
      <div className="timeline-dot" />

      {/* Content */}
      <div className="border-2 border-brutal-black shadow-brutal-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold border-2 border-terminal-green text-terminal-green bg-brutal-black px-2.5 py-1 w-fit">
            <Icon size={12} strokeWidth={2.5} />
            {entry.tag}
          </span>
          <span className="font-heading font-black text-base sm:text-lg uppercase">
            {entry.company}
          </span>
        </div>
        <p className="font-mono text-xs text-brutal-black/50 mb-4">{entry.period}</p>
        <p className="font-mono text-sm leading-relaxed">{entry.description}</p>
      </div>
    </div>
  )
}

export default function OperationsView({ onNavigate }) {
  return (
    <div className="view-enter min-h-screen">
      <div className="w-full max-w-7xl mx-auto px-8 sm:px-12 md:px-16 lg:px-20 py-16">

        {/* Top Bar */}
        <div className="flex items-center gap-5 mb-12 border-b-2 border-brutal-black pb-5">
          <button
            id="back-from-operations"
            onClick={() => onNavigate('home')}
            className="brutal-btn inline-flex items-center gap-2 border-2 border-brutal-black px-4 py-2 font-mono text-sm font-bold shadow-brutal-sm hover:bg-brutal-black hover:text-brutal-white transition-colors duration-150 cursor-pointer rounded-none"
          >
            <ArrowLeft size={16} strokeWidth={2.5} />
            cd ..
          </button>
          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight">
            OPERATIONS_LOG
          </h2>
        </div>

        {/* Terminal-style breadcrumb */}
        <div className="font-mono text-sm text-brutal-black/50 mb-12">
          <span className="text-terminal-green">~</span>/operations_log
          <span className="cursor-blink text-terminal-green ml-1">█</span>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column: Commit Log Timeline */}
          <div>
            <h3 className="font-heading font-black text-lg uppercase tracking-tight mb-8 border-b-2 border-brutal-black pb-3">
              // COMMIT_LOG
            </h3>
            <div className="relative">
              {TIMELINE_ENTRIES.map((entry, i) => (
                <TimelineEntry
                  key={entry.company}
                  entry={entry}
                  isLast={i === TIMELINE_ENTRIES.length - 1}
                />
              ))}
            </div>
          </div>

          {/* Right Column: System Config */}
          <div>
            <h3 className="font-heading font-black text-lg uppercase tracking-tight mb-8 border-b-2 border-brutal-black pb-3">
              // SYSTEM_CONFIG
            </h3>

            {/* Skills JSON Block */}
            <div className="border-2 border-brutal-black shadow-brutal mb-10">
              <div className="bg-brutal-black text-brutal-white font-mono text-xs px-4 py-2 flex items-center gap-2 border-b-2 border-brutal-black">
                <span className="w-3 h-3 bg-red-500 inline-block" />
                <span className="w-3 h-3 bg-yellow-400 inline-block" />
                <span className="w-3 h-3 bg-terminal-green inline-block" />
                <span className="ml-2">system_config.json</span>
              </div>
              <JsonRenderer data={SKILLS_JSON} />
            </div>

            {/* Education Block */}
            <div className="border-2 border-brutal-black shadow-brutal">
              <div className="bg-brutal-black text-brutal-white font-mono text-xs px-4 py-2 border-b-2 border-brutal-black">
                // KNOWLEDGE_BASE
              </div>
              <div className="p-6">
                <div className="mb-5">
                  <p className="font-heading font-black text-base uppercase">
                    COMSATS University Islamabad
                  </p>
                  <p className="font-mono text-xs text-brutal-black/50 mt-1">
                    Attock Campus
                  </p>
                  <p className="font-mono text-sm mt-3">
                    BS Software Engineering
                  </p>
                  <p className="font-mono text-xs text-brutal-black/50 mt-1">
                    2024 — Present
                  </p>
                </div>
                <div className="border-t-2 border-brutal-black pt-5">
                  <p className="font-mono text-xs text-brutal-black/40">
                    Certifications: Google Cloud, LangChain, FastAPI
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* EOF marker */}
        <div className="font-mono text-xs text-brutal-black/30 mt-16 border-t-2 border-brutal-black/20 pt-5">
          --- EOF: operations log complete ---
        </div>

      </div>
    </div>
  )
}
