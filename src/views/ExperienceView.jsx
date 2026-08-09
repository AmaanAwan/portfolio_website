import { Briefcase, Code, Users, Cpu, BookOpen, Sparkles, Calendar } from 'lucide-react'

const TIMELINE_ENTRIES = [
  {
    roleTag: 'Founder',
    icon: Briefcase,
    company: 'Agile & Metric',
    period: 'Jun 2026 — Present | Remote',
    description:
      'Agile & Metric is my personal incubator and validation hub where I test my ideas of all sorts — from SaaS products to AI automation services, coming up with hypotheses and pitching them. I either validate the market demand or build a live working MVP version of it to test real user traction.',
  },
  {
    roleTag: 'Client-facing Full-Stack AI Engineer',
    icon: Code,
    company: 'RezinX',
    period: 'Mar 2026 — Present | Hybrid',
    description:
      'Engineered and deployed the end-to-end cloud infrastructure of CreatorsFlow for independent content creators, translating unstructured user-experience requests into precise FastAPI endpoints, a responsive React (Vite, TypeScript) dashboard, and production Supabase database schemas. Programmed modular Python REST APIs and integrated secure OAuth 2.0 authentication flows (Meta, YouTube, X), resolving critical concurrency race conditions using database-backed token stores with per-user-platform asyncio.Lock mechanisms. Conducted comparative benchmark testing of third-party LLMs (GPT-4o, Claude, Gemini) against latency, throughput, and token-cost constraints.',
  },
  {
    roleTag: 'AI Intern',
    icon: Cpu,
    company: 'Zimli Technologies',
    period: 'May 2025 — Oct 2025 | Remote',
    description:
      'Engineered a RAG-based context-aware QA assistant utilizing the Gemini LLM paired with custom web-scraping pipelines for technical extraction. Developed an experimental audio classification framework for emotion recognition using unsupervised K-Means clustering and MFCC feature extraction via Librosa, visualizing high-dimensional patterns with t-SNE and building functional FastAPI backends.',
  },
  {
    roleTag: 'Teacher & Coordinator',
    icon: BookOpen,
    company: 'The Light Academy',
    period: 'Sep 2023 — Mar 2026 | Remote',
    description:
      'Instructed university-level students in foundational Artificial Intelligence concepts, object-oriented programming, and modern software development frameworks. Taught Computer Science and Mathematics to secondary students while streamlining academic scheduling, student relations, and course coordination.',
  },
  {
    roleTag: 'Community Leadership',
    icon: Users,
    company: 'Google Developers Group on Campus',
    period: '2023 — 2026 | COMSATS Attock',
    description:
      'Directing a cross-functional leadership and developer network of 50 team members executing strategic educational programming and event partnerships. Conceptualized, organized, and hosted the nationwide "For the Love of AI" event series (Episode 1: Agentic Edition & Episode 2: Startup Edition) teaching student developers rapid AI prototyping. Represented campus at national tech events (DevFest Islamabad, Peshawar, Google I/O Extended).',
  },
]

export default function ExperienceView({ _onNavigate }) {
  return (
    <div className="view-enter min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-10">

      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto pt-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00FF88]/10 text-[#00FF88] border border-[#00FF88]/20 text-xs font-mono">
          <Sparkles size={14} />
          <span>CAREER CHRONOLOGY &amp; LEADERSHIP</span>
        </div>
        <h1 className="font-serif italic text-4xl sm:text-6xl text-white font-normal leading-tight">
          Professional Experience
        </h1>
        <p className="font-sans text-sm sm:text-base text-[#A0ABA5]">
          A timeline of founder roles, AI engineering positions, academic research, and tech leadership.
        </p>
      </div>

      {/* Timeline List */}
      <div className="space-y-6 relative before:absolute before:inset-0 before:left-4 sm:before:left-6 before:w-0.5 before:bg-white/10">
        {TIMELINE_ENTRIES.map((entry, index) => {
          const Icon = entry.icon
          return (
            <div key={index} className="relative pl-10 sm:pl-14 group">

              {/* Node Bullet */}
              <div className="absolute left-2 sm:left-4 top-6 -translate-x-1/2 w-4 h-4 rounded-full bg-[#060908] border-2 border-[#00FF88] group-hover:bg-[#00FF88] transition-colors shadow-[0_0_10px_rgba(0,255,136,0.5)]" />

              {/* Glass Card */}
              <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-4 border border-white/10">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b border-white/10 pb-4">
                  <div className="space-y-1.5">
                    {/* Green role tag */}
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00FF88]/10 text-[#00FF88] border border-[#00FF88]/25 text-xs font-mono font-semibold">
                      <Icon size={13} />
                      {entry.roleTag}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-white font-sans pt-1">
                      {entry.company}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#A0ABA5] pt-1">
                    <Calendar size={14} className="text-[#00FF88]" />
                    <span>{entry.period}</span>
                  </div>
                </div>

                <p className="font-sans text-sm sm:text-base text-[#D0D8D4] leading-relaxed">
                  {entry.description}
                </p>
              </div>

            </div>
          )
        })}
      </div>

    </div>
  )
}
