import { UserCheck, ShieldCheck, Zap, Award } from 'lucide-react'

const PERSONA_CONFIGS = [
  {
    id: 'Tech Lead',
    label: 'Tech Lead / Architect',
    icon: ShieldCheck,
    color: 'border-[#00FF88]/40 text-[#00FF88] bg-[#00FF88]/10',
    desc: 'Deep-dive trade-offs, concurrency locks, PyTorch MNRL & metrics',
  },
  {
    id: 'HR Partner',
    label: 'Talent Acquisition / HR',
    icon: UserCheck,
    color: 'border-sky-500/40 text-sky-400 bg-sky-500/10',
    desc: 'GDG leadership, education, soft skills & availability',
  },
  {
    id: 'Founder',
    label: 'Founder / VP Product',
    icon: Zap,
    color: 'border-purple-500/40 text-purple-400 bg-purple-500/10',
    desc: '0-to-1 execution speed, live SaaS, MRR parsing & business impact',
  },
  {
    id: 'Executive',
    label: 'Executive AI Director',
    icon: Award,
    color: 'border-amber-500/40 text-amber-400 bg-amber-500/10',
    desc: 'Strategic RAG vision, cybersecurity risk & ROI',
  },
]

export default function PersonaSelector({ currentPersona, onSelectPersona }) {
  return (
    <div className="glass-panel p-4 rounded-2xl border border-white/10 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono text-[#A0ABA5] tracking-wider uppercase flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#00FF88] animate-pulse" />
          Select Recruiter Persona (Adapts Response Style)
        </span>
        <span className="text-xs font-mono text-[#00FF88] font-semibold">
          Active: {currentPersona}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {PERSONA_CONFIGS.map(p => {
          const Icon = p.icon
          const isActive = currentPersona === p.id
          return (
            <button
              key={p.id}
              onClick={() => onSelectPersona(p.id)}
              className={`p-3 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between space-y-1.5 ${
                isActive
                  ? `${p.color} shadow-[0_0_15px_rgba(0,255,136,0.15)] ring-1 ring-current`
                  : 'bg-white/5 border-white/10 text-[#A0ABA5] hover:text-[#E0E6E3] hover:bg-white/10'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-sans font-semibold text-xs flex items-center gap-1.5">
                  <Icon size={14} />
                  {p.label}
                </span>
                {isActive && <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-white/20">ACTIVE</span>}
              </div>
              <p className="text-[11px] font-sans leading-tight opacity-80">
                {p.desc}
              </p>
            </button>
          )
        })}
      </div>
    </div>
  )
}
