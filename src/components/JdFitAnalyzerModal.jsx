import { useState } from 'react'
import { Sparkles, FileText, CheckCircle2, X, Copy, Check } from 'lucide-react'
import { recruiterAgentService } from '../services/recruiterAgentService.js'

export default function JdFitAnalyzerModal({ isOpen, onClose }) {
  const [jdText, setJdText] = useState('')
  const [analysis, setAnalysis] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [copied, setCopied] = useState(false)

  if (!isOpen) return null

  const handleAnalyze = (e) => {
    e.preventDefault()
    if (!jdText.trim()) return

    setIsAnalyzing(true)
    setTimeout(() => {
      const res = recruiterAgentService.evaluateJdFit(jdText)
      setAnalysis(res)
      setIsAnalyzing(false)
    }, 500)
  }

  const sampleJd = `Senior AI & Full-Stack Engineer
Requirements:
- Experience building RAG pipelines & multi-agent workflows
- Strong Python, FastAPI, and PyTorch deep learning background
- Experience with vector databases (Supabase Pgvector), contrastive learning, and model fine-tuning
- Production experience deploying cloud APIs and background job queues`

  const handleCopySummary = () => {
    if (!analysis) return
    const text = `Candidate Alignment Summary for Muhammad Amaan:\nFit Score: ${analysis.scorePercentage}%\nMatched Stack: ${analysis.matchedTech.join(', ')}\nKey Projects: ${analysis.matchedProjects.join(', ')}\nSummary: ${analysis.summary}`
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel w-full max-w-3xl rounded-3xl border border-white/20 shadow-2xl bg-[#080D0B] overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Title Bar */}
        <div className="bg-[#0C1210] px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#00FF88] font-mono text-sm font-bold">
            <Sparkles size={16} />
            <span>GRAPH RAG JOB DESCRIPTION (JD) FIT ANALYZER</span>
          </div>
          <button
            onClick={onClose}
            className="text-[#A0ABA5] hover:text-white transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          <p className="text-xs sm:text-sm text-[#A0ABA5]">
            Paste any Job Description or target role requirements below. Amaan&apos;s Recruiter Agent will run an instant Graph RAG matching evaluation against his skills, metrics, and project trade-offs.
          </p>

          <form onSubmit={handleAnalyze} className="space-y-3">
            <div className="relative">
              <textarea
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                placeholder="Paste Job Description text here..."
                rows={5}
                className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 focus:border-[#00FF88] text-xs font-mono text-[#E0E6E3] placeholder-[#A0ABA5]/50 outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setJdText(sampleJd)}
                className="absolute right-3 bottom-3 text-[11px] font-mono text-[#00FF88] hover:underline cursor-pointer bg-[#00FF88]/10 px-2.5 py-1 rounded-md border border-[#00FF88]/20"
              >
                + Insert Sample JD
              </button>
            </div>

            <button
              type="submit"
              disabled={isAnalyzing || !jdText.trim()}
              className="w-full py-3 rounded-xl bg-[#00FF88] text-[#060908] font-bold text-xs sm:text-sm font-mono flex items-center justify-center gap-2 hover:bg-[#00FF88]/90 transition-colors disabled:opacity-50 cursor-pointer shadow-[0_0_20px_rgba(0,255,136,0.3)]"
            >
              {isAnalyzing ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-black border-t-transparent animate-spin" />
                  Running Graph RAG Evaluation...
                </>
              ) : (
                <>
                  <FileText size={16} />
                  Evaluate Candidate Fit Score
                </>
              )}
            </button>
          </form>

          {/* Analysis Scorecard */}
          {analysis && (
            <div className="glass-panel p-6 rounded-2xl border border-[#00FF88]/30 bg-[#00FF88]/5 space-y-4 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-[#00FF88]/15 border border-[#00FF88]/40 flex items-center justify-center text-[#00FF88] font-mono font-bold text-xl shadow-[0_0_15px_rgba(0,255,136,0.2)]">
                    {analysis.scorePercentage}%
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white font-sans flex items-center gap-2">
                      Alignment Score: High Match
                      <CheckCircle2 size={16} className="text-[#00FF88]" />
                    </h4>
                    <p className="text-xs text-[#A0ABA5]">
                      Evaluated against 35 Knowledge Graph entities
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleCopySummary}
                  className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-mono text-white flex items-center gap-1.5 transition-colors cursor-pointer border border-white/10"
                >
                  {copied ? <Check size={14} className="text-[#00FF88]" /> : <Copy size={14} />}
                  {copied ? 'Copied to Clipboard' : 'Copy Interview Notes'}
                </button>
              </div>

              <div className="space-y-2 text-xs font-sans text-[#D0D8D4] leading-relaxed">
                <p className="font-semibold text-white">{analysis.summary}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 font-mono">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                    <span className="text-[#00FF88] text-[11px] font-bold block">MATCHED STACK &amp; TECH:</span>
                    <span className="text-[#A0ABA5] text-[11px]">{analysis.matchedTech.join(', ')}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                    <span className="text-[#00FF88] text-[11px] font-bold block">KEY MATCHED PROJECTS:</span>
                    <span className="text-[#A0ABA5] text-[11px]">{analysis.matchedProjects.join(', ')}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  )
}
