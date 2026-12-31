import { UserCheck, ShieldCheck, Zap, Award } from 'lucide-react'

const PERSONA_CONFIGS = [
  {
    id: 'Founder',
    label: 'Founder / VP Product',
    icon: Zap,
    color: 'border-purple-300 text-purple-900 bg-purple-50',
    desc: 'High-impact 0-to-1 execution, shipping live SaaS, cost & risk ROI',
  },
  {
    id: 'Tech Lead',
    label: 'Tech Lead / Architect',
    icon: ShieldCheck,
    color: 'border-emerald-300 text-emerald-900 bg-emerald-50',
    desc: 'Deep-dive trade-offs, Z3 SMT proofs, concurrency locks & PyTorch MNRL',
  },
  {
    id: 'HR Partner',
    label: 'Talent Acquisition / HR',
    icon: UserCheck,
    color: 'border-sky-300 text-sky-900 bg-sky-50',
    desc: 'GDG leadership, education, soft skills & availability',
  },
  {
    id: 'Executive',
    label: 'Executive AI Director',
    icon: Award,
    color: 'border-amber-300 text-amber-900 bg-amber-50',
    desc: 'Enterprise AI governance, compliance firewalls & strategic ROI',
  },
]

export default function PersonaSelector({ currentPersona, onSelectPersona }) {
  return (
    <div className="glass-panel-light p-4 rounded-2xl border border-slate-200 bg-white space-y-3 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono text-slate-500 tracking-wider uppercase flex items-center gap-1.5 font-semibold">
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
          Select Recruiter Persona (Adapts Agent Tone)
        </span>
        <span className="text-xs font-mono text-emerald-800 font-bold">
          Active Mode: {currentPersona}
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
                  ? `${p.color} shadow-sm ring-1 ring-current font-semibold`
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-sans font-semibold text-xs flex items-center gap-1.5">
                  <Icon size={14} />
                  {p.label}
                </span>
                {isActive && <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-white text-slate-900 shadow-xs">ACTIVE</span>}
              </div>
              <p className="text-[11px] font-sans leading-tight opacity-90">
                {p.desc}
              </p>
            </button>
          )
        })}
      </div>
    </div>
  )
}
