import { useState } from 'react'
import { Sparkles, FileText, CheckCircle2, X, Copy, Check } from 'lucide-react'
import { recruiterAgentService } from '../services/recruiterAgentService.js'

export default function JdFitAnalyzerModal({ isOpen, onClose }) {
  const [jdText, setJdText] = useState('')
  const [analysis, setAnalysis] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [copied, setCopied] = useState(false)

  if (!isOpen) return null

  const handleAnalyze = async (e) => {
    e.preventDefault()
    if (!jdText.trim()) return

    setIsAnalyzing(true)
    try {
      const res = await recruiterAgentService.evaluateJdFit(jdText)
      setAnalysis(res)
    } catch (err) {
      console.error('Error evaluating JD fit:', err)
    } finally {
      setIsAnalyzing(false)
    }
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel-light w-full max-w-3xl rounded-3xl border border-slate-200 shadow-xl bg-white overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Title Bar */}
        <div className="bg-slate-900 px-6 py-4 border-b border-slate-800 flex items-center justify-between text-white">
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-sm font-bold">
            <Sparkles size={16} />
            <span>GRAPH RAG JOB DESCRIPTION (JD) FIT ANALYZER</span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          <p className="text-xs sm:text-sm text-slate-600 font-sans">
            Paste any Job Description or target role requirements below. Amaan&apos;s Recruiter Agent will run an instant Graph RAG matching evaluation against his skills, metrics, and project trade-offs.
          </p>

          <form onSubmit={handleAnalyze} className="space-y-3">
            <div className="relative">
              <textarea
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                placeholder="Paste Job Description text here..."
                rows={5}
                className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-emerald-500 text-xs font-mono text-slate-900 placeholder-slate-400 outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setJdText(sampleJd)}
                className="absolute right-3 bottom-3 text-[11px] font-mono text-emerald-800 hover:underline cursor-pointer bg-emerald-100 px-2.5 py-1 rounded-md border border-emerald-200 font-semibold"
              >
                + Insert Sample JD
              </button>
            </div>

            <button
              type="submit"
              disabled={isAnalyzing || !jdText.trim()}
              className="w-full py-3 rounded-xl bg-[#10B981] text-white font-bold text-xs sm:text-sm font-mono flex items-center justify-center gap-2 hover:bg-slate-900 transition-colors disabled:opacity-50 cursor-pointer shadow-sm"
            >
              {isAnalyzing ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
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
            <div className="glass-panel-light p-6 rounded-2xl border border-emerald-300 bg-emerald-50/50 space-y-4 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-200 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-mono font-bold text-xl shadow-sm">
                    {analysis.scorePercentage}%
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 font-sans flex items-center gap-2">
                      Alignment Score: High Match
                      <CheckCircle2 size={16} className="text-emerald-600" />
                    </h4>
                    <p className="text-xs text-slate-600">
                      Evaluated against 35 Knowledge Graph entities
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleCopySummary}
                  className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-xs font-mono text-slate-800 flex items-center gap-1.5 transition-colors cursor-pointer border border-slate-200 shadow-xs font-medium"
                >
                  {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                  {copied ? 'Copied to Clipboard' : 'Copy Interview Notes'}
                </button>
              </div>

              <div className="space-y-2 text-xs font-sans text-slate-700 leading-relaxed">
                <p className="font-semibold text-slate-900">{analysis.summary}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 font-mono">
                  <div className="p-3 rounded-xl bg-white border border-emerald-200 space-y-1">
                    <span className="text-emerald-800 text-[11px] font-bold block">MATCHED STACK &amp; TECH:</span>
                    <span className="text-slate-600 text-[11px]">{analysis.matchedTech.join(', ')}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-emerald-200 space-y-1">
                    <span className="text-emerald-800 text-[11px] font-bold block">KEY MATCHED PROJECTS:</span>
                    <span className="text-slate-600 text-[11px]">{analysis.matchedProjects.join(', ')}</span>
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
