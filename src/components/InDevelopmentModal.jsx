import { AlertTriangle, Construction, X, Sparkles, CheckCircle2 } from 'lucide-react'

export default function InDevelopmentModal({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel-light w-full max-w-lg rounded-3xl border border-amber-200/80 shadow-2xl bg-white overflow-hidden flex flex-col transform transition-all duration-300 scale-100">
        
        {/* Banner Header Accent */}
        <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-6 py-4 flex items-center justify-between text-white shadow-sm">
          <div className="flex items-center gap-2.5 font-mono text-xs sm:text-sm font-bold tracking-wider">
            <Construction size={18} className="animate-bounce" />
            <span>SYSTEM STATUS: IN DEVELOPMENT</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-amber-100 hover:text-white hover:bg-white/20 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 space-y-6 text-center">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shadow-inner">
            <AlertTriangle size={32} />
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-mono font-semibold">
              <Sparkles size={13} strokeWidth={2.5} />
              <span>ACTIVE REFINEMENT &amp; TRAINING</span>
            </div>
            <h3 className="font-serif italic text-2xl sm:text-3xl text-slate-900 font-normal">
              Recruiter Agent is In Development
            </h3>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans max-w-md mx-auto">
            Muhammad Amaan&apos;s Autonomous Recruiter Agent (powered by Google Agent Development Kit &amp; Graph RAG) is currently undergoing active development, SPECTER2 model fine-tuning, and real-time GCP Cloud Run integration.
          </p>

          <div className="bg-amber-50/70 border border-amber-200/60 rounded-2xl p-4 text-left text-xs font-mono text-amber-900 space-y-2">
            <div className="flex items-center gap-2 font-bold text-amber-800">
              <CheckCircle2 size={14} className="text-amber-600" />
              <span>What to expect:</span>
            </div>
            <ul className="list-disc list-inside space-y-1 text-slate-700 pl-1">
              <li>Interactive Multi-Persona AI switching (Tech Lead &amp; HR)</li>
              <li>Live Knowledge Graph visualization &amp; entity traversal</li>
              <li>Instant Job Description (JD) fit matching</li>
              <li>Responses may update as agent prompts &amp; tools evolve</li>
            </ul>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 px-6 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-mono text-xs font-bold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Proceed to Agent Terminal</span>
            <Sparkles size={14} />
          </button>
        </div>

      </div>
    </div>
  )
}
