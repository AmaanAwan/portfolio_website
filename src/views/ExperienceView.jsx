import { Briefcase, Code, Users, Cpu, BookOpen, Sparkles, Calendar, GraduationCap } from 'lucide-react'

const TIMELINE_ENTRIES = [
  {
    roleTag: 'Founder & Venture Builder',
    icon: Briefcase,
    company: 'Agile & Metric',
    period: 'Dec 2027 — Present | Remote',
    description:
      'Agile & Metric is my personal incubator and validation hub where I test hypotheses across AI automation, SaaS products, and autonomous workflow tooling. I rapid-prototype live MVPs to validate real market demand and user engagement.',
  },
  {
    roleTag: 'Teaching Assistant (Lab Instructor)',
    icon: GraduationCap,
    company: 'COMSATS University Islamabad, Attock Campus',
    period: 'Jan 2027 — Present | Onsite',
    description:
      'Serving in the role of Lab Instructor under the title of Teaching Assistant, conducting and teaching hands-on laboratory sessions, guiding undergraduate students through practical implementations, and evaluating lab coursework.',
  },
  {
    roleTag: 'Computer Teacher (Senior Section)',
    icon: BookOpen,
    company: 'Fazaia Degree College, MRF, Kamra',
    period: 'Oct 2026 — Nov 2026 | Remote',
    description:
      'Designed and delivered Senior Section (Grades 9 & 10) computer science curricula covering foundational programming, digital logic, and web development. Authored and administered technical assessments, practical evaluations, and diagnostic grading rubrics to measure student comprehension and enforce board-standard academic rigor across secondary cohorts.',
  },
  {
    roleTag: 'Full-Stack AI Engineer',
    icon: Code,
    company: 'RezinX',
    period: 'Mar 2026 — Sep 2026 | Remote',
    description:
      'Engineered and deployed the end-to-end cloud infrastructure of CreatorsFlow for independent content creators, translating user workflows into high-concurrency FastAPI endpoints, a responsive React (Vite, TypeScript) dashboard, and Supabase PostgreSQL schemas. Programmed modular Python REST APIs and integrated OAuth 2.0 flows across 6 social networks (YouTube, Meta, TikTok, X, Patreon, Shopify), solving OAuth token refresh race conditions using database-backed token stores with per-user-platform asyncio.Lock concurrency guards.',
  },
  {
    roleTag: 'AI Engineering Intern',
    icon: Cpu,
    company: 'Zimli Technologies',
    period: 'May 2025 — Oct 2025 | Remote',
    description:
      'Engineered a RAG-based context-aware QA assistant utilizing Gemini LLM paired with custom web-scraping pipelines for technical data extraction. Developed an audio classification framework for emotion recognition using unsupervised K-Means clustering and MFCC feature extraction via Librosa, visualizing high-dimensional patterns with t-SNE.',
  },
  {
    roleTag: 'AI & CS Instructor',
    icon: BookOpen,
    company: 'The Light Academy',
    period: 'Sep 2023 — Mar 2026 | Remote',
    description:
      'Instructed university-level students in Artificial Intelligence, object-oriented programming, and modern software engineering frameworks. Streamlined academic scheduling and curriculum coordination.',
  },
  {
    roleTag: 'GDG Campus Leadership',
    icon: Users,
    company: 'Google Developers Group on Campus',
    period: '2023 — 2026 | COMSATS Attock',
    description:
      'Directed a cross-functional network of 50 team members executing strategic educational developer events. Conceptualized and hosted the nationwide "For the Love of AI" event series teaching student developers rapid AI prototyping. Represented campus at national tech events (DevFest Islamabad, Peshawar, Google I/O Extended).',
  },
]

export default function ExperienceView({ _onNavigate }) {
  return (
    <div className="view-enter min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-10">

      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto pt-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 text-[#047857] border border-emerald-200 text-xs font-mono">
          <Sparkles size={14} />
          <span>CAREER CHRONOLOGY &amp; LEADERSHIP</span>
        </div>
        <h1 className="font-serif italic text-4xl sm:text-6xl text-slate-900 font-normal leading-tight">
          Professional Experience
        </h1>
        <p className="font-sans text-sm sm:text-base text-slate-600">
          A timeline of founder roles, AI engineering positions, academic research, and tech leadership.
        </p>
      </div>

      {/* Timeline List */}
      <div className="space-y-6 relative before:absolute before:inset-0 before:left-4 sm:before:left-6 before:w-0.5 before:bg-slate-200">
        {TIMELINE_ENTRIES.map((entry, index) => {
          const Icon = entry.icon
          return (
            <div key={index} className="relative pl-10 sm:pl-14 group">

              {/* Node Bullet */}
              <div className="absolute left-2 sm:left-4 top-6 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-2 border-[#10B981] group-hover:bg-[#10B981] transition-colors shadow-sm" />

              {/* Glass Card */}
              <div className="glass-panel-light p-6 sm:p-8 rounded-3xl space-y-4 border border-slate-200 bg-white">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b border-slate-100 pb-4">
                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-[#047857] border border-emerald-200 text-xs font-mono font-semibold">
                      <Icon size={13} />
                      {entry.roleTag}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-sans pt-1">
                      {entry.company}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-500 pt-1 font-medium">
                    <Calendar size={14} className="text-emerald-600" />
                    <span>{entry.period}</span>
                  </div>
                </div>

                <p className="font-sans text-sm sm:text-base text-slate-700 leading-relaxed">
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
