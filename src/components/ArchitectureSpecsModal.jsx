import { Network, Server, Cpu, CheckCircle2, X, Sparkles, Database, ShieldCheck } from 'lucide-react'

export default function ArchitectureSpecsModal({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel-light w-full max-w-2xl rounded-3xl border border-emerald-200/80 shadow-2xl bg-white overflow-hidden flex flex-col transform transition-all duration-300 scale-100 max-h-[90vh]">
        
        {/* Banner Header */}
        <div className="bg-slate-900 px-6 py-4 flex items-center justify-between text-white shadow-sm border-b border-slate-800">
          <div className="flex items-center gap-2.5 font-mono text-xs sm:text-sm font-bold tracking-wider text-emerald-400">
            <Cpu size={18} />
            <span>GOOGLE ADK RECRUITER AGENT // SYSTEM SPECIFICATION</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto font-sans text-slate-800">
          
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-mono font-semibold border border-emerald-200">
              <Sparkles size={13} />
              <span>LIVE SERVERLESS REASONING ENGINE (V2.6.0)</span>
            </div>
            <h3 className="font-serif italic text-2xl sm:text-3xl text-slate-900 font-normal">
              Autonomous Recruiter Agent Architecture
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
              An autonomous multi-persona conversational microservice built on the <strong>Google Cloud Agent Development Kit (ADK)</strong> and <strong>Google GenAI SDK (Gemini 3.6 Flash)</strong>, grounded deterministically via multi-hop <strong>Graph RAG</strong>.
            </p>
          </div>

          {/* Architecture Metric Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-slate-500 block">LLM Engine</span>
              <span className="font-bold text-slate-900 text-sm flex items-center gap-1">
                <Cpu size={14} className="text-emerald-600" />
                Gemini 3.6 Flash
              </span>
              <span className="text-[11px] text-emerald-700 font-medium">Unconstrained Headroom</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-slate-500 block">Knowledge Engine</span>
              <span className="font-bold text-slate-900 text-sm flex items-center gap-1">
                <Network size={14} className="text-sky-600" />
                Multi-Hop Graph RAG
              </span>
              <span className="text-[11px] text-sky-700 font-medium">42+ Entities &amp; Edges</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-slate-500 block">Cloud Transport</span>
              <span className="font-bold text-slate-900 text-sm flex items-center gap-1">
                <Server size={14} className="text-purple-600" />
                FastAPI Serverless
              </span>
              <span className="text-[11px] text-purple-700 font-medium">Vercel &amp; GCP Cloud Run</span>
            </div>
          </div>

          {/* Core System Pillars */}
          <div className="space-y-3 font-sans text-xs sm:text-sm">
            <h4 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-1">
              Core Engineering Pillars
            </h4>
            
            <div className="space-y-2.5">
              <div className="flex items-start gap-2.5">
                <ShieldCheck size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900">Deterministic Graph RAG Grounding:</strong> Traverses multi-hop entity graphs before LLM synthesis to eliminate hallucinations and enforce 100% statutory provenance.
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Database size={16} className="text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900">Adaptive Multi-Persona Calibration:</strong> Dynamically adjusts technical vocabulary, metrics depth, and output formatting based on whether a Tech Lead, HR Partner, Founder, or Executive is evaluating.
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-purple-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900">Multi-Turn Session Memory:</strong> Retains conversation history across sequential queries for seamless pronoun resolution and natural technical drill-downs.
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 px-6 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-mono text-xs font-bold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Explore Recruiter Agent Terminal</span>
            <Sparkles size={14} />
          </button>
        </div>

      </div>
    </div>
  )
}
