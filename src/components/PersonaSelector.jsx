import { UserCheck, ShieldCheck, Zap, Award } from 'lucide-react'

const PERSONA_CONFIGS = [
  {
    id: 'Founder',
    label: 'Founder / VP',
    icon: Zap,
    desc: 'High-impact 0-to-1 execution, shipping live SaaS, cost & risk ROI',
  },
  {
    id: 'Tech Lead',
    label: 'Tech Lead',
    icon: ShieldCheck,
    desc: 'Deep-dive trade-offs, Z3 SMT proofs, concurrency locks & PyTorch MNRL',
  },
  {
    id: 'HR Partner',
    label: 'HR / Talent',
    icon: UserCheck,
    desc: 'GDG leadership, education, soft skills & availability',
  },
  {
    id: 'Executive',
    label: 'Executive',
    icon: Award,
    desc: 'Enterprise AI governance, compliance firewalls & strategic ROI',
  },
]

export default function PersonaSelector({ currentPersona, onSelectPersona }) {
  return (
    <div className="inline-flex items-center gap-1 p-1 rounded-full bg-slate-100/90 border border-slate-200/80 overflow-x-auto scrollbar-none max-w-full">
      {PERSONA_CONFIGS.map(p => {
        const Icon = p.icon
        const isActive = currentPersona === p.id
        return (
          <button
            key={p.id}
            onClick={() => onSelectPersona(p.id)}
            title={p.desc}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              isActive
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
            }`}
          >
            <Icon size={13} className={isActive ? 'text-emerald-400' : 'opacity-70'} />
            <span>{p.label}</span>
          </button>
        )
      })}
    </div>
  )
}
