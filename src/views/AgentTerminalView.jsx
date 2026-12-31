import { useState, useEffect, useRef } from 'react'
import { Sparkles, Send, Network, FileText, RefreshCw, CheckCircle2, Cpu, X, MessageSquare } from 'lucide-react'
import { recruiterAgentService } from '../services/recruiterAgentService.js'
import PersonaSelector from '../components/PersonaSelector.jsx'
import GraphRagVisualizer from '../components/GraphRagVisualizer.jsx'
import JdFitAnalyzerModal from '../components/JdFitAnalyzerModal.jsx'
import ArchitectureSpecsModal from '../components/ArchitectureSpecsModal.jsx'
import MarkdownRenderer from '../components/MarkdownRenderer.jsx'

const INITIAL_LOGS = [
  {
    type: 'agent',
    persona: 'Founder',
    text: "Hi! I'm Muhammad Amaan's Recruiter Agent (**Founder Mode**).\n\nAmaan is a 0-to-1 AI engineer who ships end-to-end production systems — from **JurisAST** (Microsoft Z3 AI security firewall, **100.0% safety recall**, **0.0% token overhead**, **<5ms**) and **CreatorsFlow** (live 6-platform SaaS), to **99.27% LLM token compression** and **0.9700 SPECTER2 Accuracy@1**.\n\nAsk anything about Amaan or your hiring requirements below.",
  },
]

const ANIMATED_PLACEHOLDERS = [
  "Ask anything about Amaan's projects, impact, or background...",
  "Ask questions related to your role or hiring requirements...",
  "e.g. How can Amaan accelerate our 0-to-1 AI roadmap?",
  "e.g. How does JurisAST verify agent security in <5ms?",
  "e.g. Is Amaan a strong fit for a Founding AI Engineer role?",
]

const QUICK_PROMPTS = [
  { label: '0-to-1 Impact', query: 'How impactful can Amaan be as a 0-to-1 AI engineer?' },
  { label: 'JurisAST (<5ms Z3)', query: 'How does JurisAST formally verify AI agent security in <5ms?' },
  { label: 'CreatorsFlow Scale', query: 'How does CreatorsFlow handle OAuth concurrency & race conditions?' },
  { label: 'Policy Red-Teaming', query: 'Explain Policy Red-Teaming multi-agent architecture' },
  { label: 'SPECTER2 (0.97 Acc)', query: 'What is his fine-tuned SPECTER2 retrieval accuracy?' },
]

function useTypewriterPlaceholder(phrases, isPaused) {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const current = phrases[phraseIndex]
    let timeout

    if (!isDeleting && charIndex < current.length) {
      timeout = setTimeout(() => setCharIndex(c => c + 1), 38)
    } else if (!isDeleting && charIndex === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200)
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex(c => c - 1), 18)
    } else {
      setIsDeleting(false)
      setPhraseIndex(i => (i + 1) % phrases.length)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, phraseIndex, phrases, isPaused])

  return phrases[phraseIndex].slice(0, charIndex)
}

export default function AgentTerminalView({ _onNavigate }) {
  const [logs, setLogs] = useState(INITIAL_LOGS)
  const [input, setInput] = useState('')
  const [currentPersona, setCurrentPersona] = useState('Founder')
  const [isProcessing, setIsProcessing] = useState(false)
  const [showGraph, setShowGraph] = useState(false)
  const [isJdModalOpen, setIsJdModalOpen] = useState(false)
  const [isSpecsModalOpen, setIsSpecsModalOpen] = useState(false)
  const [showStatusPopup, setShowStatusPopup] = useState(true)
  const [latestTrace, setLatestTrace] = useState(null)
  const [visitedNodes, setVisitedNodes] = useState([])

  const bottomRef = useRef(null)
  const animatedPlaceholder = useTypewriterPlaceholder(ANIMATED_PLACEHOLDERS, Boolean(input))

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [logs, latestTrace])

  const handleCommand = async (queryText) => {
    const query = queryText.trim()
    if (!query) return

    const currentLogs = [...logs, { type: 'user', text: query }]
    setLogs(currentLogs)
    setInput('')
    setIsProcessing(true)

    try {
      const history = currentLogs
        .filter(l => l.type === 'user' || l.type === 'agent')
        .map(l => ({ role: l.type, text: l.text }))

      const res = await recruiterAgentService.queryGraph(query, currentPersona, history)

      setLatestTrace(res.graphTrace)
      setVisitedNodes(res.retrievedNodes || [])

      setLogs(prev => [
        ...prev,
        {
          type: 'agent',
          text: res.agentResponse,
          persona: currentPersona,
          nodesVisitedCount: res.visitedNodesCount,
          seedNodes: res.seedNodes,
          isServerless: res.isServerless,
          isLiveGemini: res.isLiveGemini,
        }
      ])
    } catch (err) {
      console.error('Terminal query error:', err)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    handleCommand(input)
  }

  const kgData = recruiterAgentService.getKnowledgeGraph()
  const showGraphTraceForPersona = currentPersona !== 'Founder' && currentPersona !== 'HR Partner'

  return (
    <div className="view-enter min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-5">

      {/* Minimal Header */}
      <div className="text-center space-y-1.5 pt-2">
        <h1 className="font-serif italic text-3xl sm:text-5xl text-slate-900 font-normal leading-tight">
          Recruiter Agent
        </h1>
        <p className="font-sans text-xs sm:text-sm text-slate-500">
          Ask about Amaan&apos;s work, impact, or fit for your hiring requirements.
        </p>
      </div>

      {/* Compact Controls Bar: Persona Pills + Quick Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <PersonaSelector
          currentPersona={currentPersona}
          onSelectPersona={setCurrentPersona}
        />

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowGraph(!showGraph)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer border ${
              showGraph
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Network size={13} />
            <span>{showGraph ? 'Hide Graph' : 'Graph'}</span>
          </button>

          <button
            onClick={() => setIsJdModalOpen(true)}
            className="px-3.5 py-1.5 rounded-full bg-[#10B981] text-white text-xs font-semibold flex items-center gap-1.5 hover:bg-slate-900 transition-colors cursor-pointer shadow-xs"
          >
            <FileText size={13} />
            <span>Evaluate JD Fit</span>
          </button>
        </div>
      </div>

      {/* Optional Graph Visualizer Drawer */}
      {showGraph && (
        <GraphRagVisualizer
          kgData={kgData}
          onSelectNodeQuery={handleCommand}
          visitedNodes={visitedNodes}
        />
      )}

      {/* Clean Chat Interface */}
      <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-900 flex flex-col min-h-[480px] max-h-[68vh]">

        {/* Messages Feed */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-4 font-sans text-sm text-slate-100">
          {logs.map((log, index) => (
            <div key={index} className="animate-fadeIn">
              {log.type === 'user' && (
                <div className="flex justify-end">
                  <div className="max-w-[85%] bg-emerald-500/15 border border-emerald-500/30 text-white px-4 py-2.5 rounded-2xl rounded-br-sm text-sm leading-relaxed">
                    {log.text}
                  </div>
                </div>
              )}

              {log.type === 'agent' && (
                <div className="space-y-2 bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pb-1.5 border-b border-slate-800/80">
                    <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                      <Sparkles size={12} />
                      {log.persona || currentPersona} Mode
                    </span>
                    <div className="flex items-center gap-2">
                      {log.isLiveGemini && (
                        <span className="text-emerald-300/90 flex items-center gap-1">
                          <CheckCircle2 size={11} />
                          Gemini
                        </span>
                      )}
                      {log.nodesVisitedCount > 0 && (log.persona || currentPersona) !== 'Founder' && (log.persona || currentPersona) !== 'HR Partner' && (
                        <span>{log.nodesVisitedCount} nodes</span>
                      )}
                    </div>
                  </div>

                  <MarkdownRenderer
                    content={log.text}
                    id={`agent-log-${index}`}
                  />
                </div>
              )}
            </div>
          ))}

          {/* Multi-Hop Graph Trace (hidden for Founder & HR Partner personas) */}
          {showGraphTraceForPersona && latestTrace && latestTrace.length > 0 && (
            <div className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/80 space-y-1.5 font-mono text-xs">
              <div className="text-emerald-400 font-semibold flex items-center gap-1.5">
                <Network size={13} />
                Graph RAG Traversal Trace
              </div>
              <div className="space-y-1 text-slate-300 pl-1">
                {latestTrace.map((t, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-white">{t.from}</span>
                    <span className="text-emerald-400">─[{t.relation}]→</span>
                    <span className="text-white">{t.to}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {isProcessing && (
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 animate-pulse px-1">
              <RefreshCw size={13} className="animate-spin" />
              <span>Thinking...</span>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Compact Single-Row Suggested Prompts + Animated Input Bar */}
        <div className="bg-slate-950/90 border-t border-slate-800 px-4 pt-3 pb-3.5 space-y-2.5">
          {/* Single Horizontal Row of Short Suggestion Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
            <span className="text-[11px] font-mono text-slate-500 shrink-0 mr-1">Try:</span>
            {QUICK_PROMPTS.map((item, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleCommand(item.query)}
                className="px-2.5 py-1 rounded-full bg-slate-800/80 hover:bg-slate-700 border border-slate-700/80 hover:border-emerald-500/40 text-[11px] font-sans text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Animated Input Prompt Box */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 rounded-xl bg-slate-900 border border-slate-700/90 focus-within:border-emerald-500/80 focus-within:ring-2 focus-within:ring-emerald-500/20 px-3 py-2 transition-all"
          >
            <MessageSquare size={15} className="text-emerald-400 shrink-0 animate-pulse" />
            <div className="relative flex-1 min-w-0">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                aria-label="Ask about Amaan or your hiring requirements"
                className="w-full bg-transparent border-none outline-none font-sans text-sm text-white relative z-10"
              />
              {!input && (
                <div className="pointer-events-none absolute inset-0 flex items-center text-sm text-slate-400 truncate">
                  <span>{animatedPlaceholder}</span>
                  <span className="cursor-blink text-emerald-400 ml-0.5 font-mono">|</span>
                </div>
              )}
            </div>
            <button
              type="submit"
              disabled={!input.trim() || isProcessing}
              className="p-2 rounded-lg bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors disabled:opacity-35 cursor-pointer shrink-0"
              aria-label="Send message"
            >
              <Send size={15} />
            </button>
          </form>
        </div>

      </div>

      {/* Dismissible Floating System Specs Pop-up (Bottom-Right) */}
      {showStatusPopup && (
        <div className="fixed bottom-5 right-5 z-40 max-w-xs bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl px-3.5 py-2.5 shadow-lg flex items-center gap-3 text-xs animate-fadeIn">
          <span className="inline-flex rounded-full h-2 w-2 bg-emerald-500 shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="font-semibold text-slate-900 truncate">Google ADK Recruiter Agent</div>
            <div className="text-[11px] text-slate-500 truncate">Graph RAG &amp; Serverless Active</div>
          </div>
          <button
            onClick={() => setIsSpecsModalOpen(true)}
            className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-medium transition-colors cursor-pointer flex items-center gap-1 shrink-0"
          >
            <Cpu size={11} />
            <span>Specs</span>
          </button>
          <button
            onClick={() => setShowStatusPopup(false)}
            className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            aria-label="Dismiss status pop-up"
          >
            <X size={13} />
          </button>
        </div>
      )}

      {/* JD Fit Analyzer Modal */}
      <JdFitAnalyzerModal
        isOpen={isJdModalOpen}
        onClose={() => setIsJdModalOpen(false)}
      />

      {/* Architecture Specs Modal */}
      <ArchitectureSpecsModal
        isOpen={isSpecsModalOpen}
        onClose={() => setIsSpecsModalOpen(false)}
      />

    </div>
  )
}
