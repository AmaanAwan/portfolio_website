import { useState, useEffect, useRef } from 'react'
import {
  Sparkles, Send, Network, FileText, RefreshCw, CheckCircle2,
  Cpu, X, MessageSquare, Maximize2, Minimize2, RotateCcw, GripHorizontal
} from 'lucide-react'
import { recruiterAgentService } from '../services/recruiterAgentService.js'
import PersonaSelector from '../components/PersonaSelector.jsx'
import GraphRagVisualizer from '../components/GraphRagVisualizer.jsx'
import JdFitAnalyzerModal from '../components/JdFitAnalyzerModal.jsx'
import ArchitectureSpecsModal from '../components/ArchitectureSpecsModal.jsx'
import MarkdownRenderer from '../components/MarkdownRenderer.jsx'

const STORAGE_SESSIONS_KEY = 'amaan_recruiter_sessions_v1'
const STORAGE_HEIGHT_KEY = 'amaan_recruiter_height_v1'
const DEFAULT_CHAT_HEIGHT = 600
const MIN_CHAT_HEIGHT = 440
const MAX_CHAT_HEIGHT = 1100

const PERSONA_GREETINGS = {
  Founder:
    "Hi! I'm Muhammad Amaan's Recruiter Agent (**Founder Mode**).\n\nAmaan is a 0-to-1 AI engineer who ships end-to-end production systems — from **JurisAST** (Microsoft Z3 AI security firewall, **100.0% safety recall**, **0.0% token overhead**, **<5ms**) and **CreatorsFlow** (live 6-platform SaaS), to **99.27% LLM token compression** and **0.9700 SPECTER2 Accuracy@1**.\n\nAsk anything about Amaan's impact or your startup's hiring requirements below.",
  'Tech Lead':
    "Hi! I'm Muhammad Amaan's Recruiter Agent (**Tech Lead Mode**).\n\nAsk me for deep architectural breakdowns, trade-offs, and Mermaid diagrams — covering **JurisAST** (Z3 SMT non-interference proofs & field-level taint projections), **CreatorsFlow** (`asyncio.Lock` OAuth mutex guards, <450ms async fan-out), **Policy Red-Teaming** (FastMCP SSE, 99.27% token compression), and **SPECTER2** (PyTorch MNRL, 0.9700 Accuracy@1).",
  'HR Partner':
    "Hi! I'm Muhammad Amaan's Recruiter Agent (**HR / Talent Mode**).\n\nI can share verified details on Amaan's **B.S. in AI (COMSATS Islamabad, June 2026)**, **Teaching Assistant / Lab Instructor** role, **GDG Campus Director** leadership (50 developers), **Google Cloud ADK / Vertex AI / DataCamp AI Security / Azure AI-900** certifications, and availability for full-time roles.",
  Executive:
    "Hi! I'm Muhammad Amaan's Recruiter Agent (**Executive Mode**).\n\nExplore how Amaan de-risks enterprise AI and drives measurable ROI — from **JurisAST** ($0 runtime formal compliance across 11 global regulations like GDPR, EU AI Act, HIPAA, PCI-DSS, and ITAR) to **Policy Red-Teaming** (99.27% token cost reduction) and **99.65% NIDS intrusion detection**.",
}

const PERSONA_QUICK_PROMPTS = {
  Founder: [
    { label: '0-to-1 Impact', query: 'How impactful can Amaan be as a 0-to-1 AI engineer?' },
    { label: 'JurisAST ($0 Security)', query: 'How does JurisAST formally verify AI agent security in <5ms?' },
    { label: 'CreatorsFlow SaaS', query: 'How did Amaan build and ship CreatorsFlow end-to-end?' },
    { label: '99.27% Cost Compression', query: 'How does Policy Red-Teaming cut LLM token costs by 99.27%?' },
    { label: 'Agile & Metric', query: 'Tell me about his Agile & Metric incubator and founder mindset' },
  ],
  'Tech Lead': [
    { label: 'JurisAST Z3 SMT', query: 'How does JurisAST formally verify AI agent security in <5ms?' },
    { label: 'OAuth Concurrency Locks', query: 'How does CreatorsFlow handle OAuth concurrency & race conditions?' },
    { label: 'Policy Red-Team DAG', query: 'Explain Policy Red-Teaming multi-agent architecture' },
    { label: 'SPECTER2 MNRL (0.97)', query: 'What is his fine-tuned SPECTER2 retrieval accuracy?' },
    { label: 'ResMind Dual Vectors', query: 'Explain ResMind dual vector space architecture' },
  ],
  'HR Partner': [
    { label: 'Education & Availability', query: 'What is Amaan education, graduation date, and availability?' },
    { label: 'Career Timeline', query: 'Walk me through Amaan work experience and teaching roles' },
    { label: 'GDG Leadership (50 Devs)', query: 'Tell me about his GDG Campus Director leadership' },
    { label: 'Certifications', query: 'What verified certifications does Amaan hold?' },
    { label: 'Contact Details', query: 'How can we contact Amaan for an interview?' },
  ],
  Executive: [
    { label: '11-Regime AI Compliance', query: 'How does JurisAST enforce GDPR, EU AI Act, and HIPAA at $0 cost?' },
    { label: 'Enterprise Risk & Governance', query: 'Tell me about Amaan AI governance, red-teaming, and cybersecurity work' },
    { label: 'LLM Cost ROI', query: 'How did Amaan achieve 99.27% token compression and 0% guardrail overhead?' },
    { label: 'Research Acceleration', query: 'How does ResMind accelerate enterprise and academic research?' },
    { label: 'Strategic Fit', query: 'Why is Amaan a strong hire for an AI Systems Architect role?' },
  ],
}

const ANIMATED_PLACEHOLDERS = [
  "Ask anything about Amaan's projects, impact, or background...",
  "Ask questions related to your role or hiring requirements...",
  "e.g. How can Amaan accelerate our 0-to-1 AI roadmap?",
  "e.g. How does JurisAST verify agent security in <5ms?",
  "e.g. Is Amaan a strong fit for a Founding AI Engineer role?",
]

function createDefaultSession(persona) {
  return {
    logs: [
      {
        type: 'agent',
        persona,
        text: PERSONA_GREETINGS[persona] || PERSONA_GREETINGS.Founder,
      },
    ],
    latestTrace: null,
    visitedNodes: [],
  }
}

function createAllDefaultSessions() {
  return {
    Founder: createDefaultSession('Founder'),
    'Tech Lead': createDefaultSession('Tech Lead'),
    'HR Partner': createDefaultSession('HR Partner'),
    Executive: createDefaultSession('Executive'),
  }
}

function loadStoredSessions() {
  const defaults = createAllDefaultSessions()
  if (typeof window === 'undefined') return defaults
  try {
    const raw = window.localStorage.getItem(STORAGE_SESSIONS_KEY)
    if (!raw) return defaults
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return defaults

    const hydrated = {}
    for (const persona of Object.keys(defaults)) {
      const saved = parsed[persona]
      if (saved && Array.isArray(saved.logs) && saved.logs.length > 0) {
        hydrated[persona] = {
          logs: saved.logs,
          latestTrace: Array.isArray(saved.latestTrace) ? saved.latestTrace : null,
          visitedNodes: Array.isArray(saved.visitedNodes) ? saved.visitedNodes : [],
        }
      } else {
        hydrated[persona] = defaults[persona]
      }
    }
    return hydrated
  } catch {
    return defaults
  }
}

function loadStoredHeight() {
  if (typeof window === 'undefined') return DEFAULT_CHAT_HEIGHT
  try {
    const val = parseInt(window.localStorage.getItem(STORAGE_HEIGHT_KEY) || '', 10)
    if (!isNaN(val) && val >= MIN_CHAT_HEIGHT && val <= MAX_CHAT_HEIGHT) {
      return val
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_CHAT_HEIGHT
}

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
  const [currentPersona, setCurrentPersona] = useState('Founder')
  const [sessions, setSessions] = useState(loadStoredSessions)
  const [processingByPersona, setProcessingByPersona] = useState({})
  const [input, setInput] = useState('')
  const [showGraph, setShowGraph] = useState(false)
  const [isJdModalOpen, setIsJdModalOpen] = useState(false)
  const [isSpecsModalOpen, setIsSpecsModalOpen] = useState(false)
  const [showStatusPopup, setShowStatusPopup] = useState(true)
  const [isExpanded, setIsExpanded] = useState(false)
  const [chatHeight, setChatHeight] = useState(loadStoredHeight)
  const [isResizing, setIsResizing] = useState(false)

  const bottomRef = useRef(null)
  const dragStartRef = useRef({ y: 0, height: DEFAULT_CHAT_HEIGHT })
  const animatedPlaceholder = useTypewriterPlaceholder(ANIMATED_PLACEHOLDERS, Boolean(input))

  const activeSession = sessions[currentPersona] || createDefaultSession(currentPersona)
  const logs = activeSession.logs
  const latestTrace = activeSession.latestTrace
  const visitedNodes = activeSession.visitedNodes
  const isProcessing = Boolean(processingByPersona[currentPersona])

  // Persist all persona sessions to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SESSIONS_KEY, JSON.stringify(sessions))
    } catch {
      // ignore storage quota errors
    }
  }, [sessions])

  // Persist user-resized chat height
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_HEIGHT_KEY, String(chatHeight))
    } catch {
      // ignore storage errors
    }
  }, [chatHeight])

  // Escape key exits fullscreen expanded chat
  useEffect(() => {
    if (!isExpanded) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsExpanded(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isExpanded])

  // Drag-to-resize bottom handle
  useEffect(() => {
    if (!isResizing) return
    const onPointerMove = (e) => {
      const delta = e.clientY - dragStartRef.current.y
      const next = Math.min(MAX_CHAT_HEIGHT, Math.max(MIN_CHAT_HEIGHT, dragStartRef.current.height + delta))
      setChatHeight(next)
    }
    const onPointerUp = () => setIsResizing(false)

    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
    }
  }, [isResizing])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [currentPersona, logs.length, latestTrace, isProcessing])

  const startResize = (e) => {
    e.preventDefault()
    dragStartRef.current = { y: e.clientY, height: chatHeight }
    setIsResizing(true)
  }

  const resetActiveSession = () => {
    setSessions(prev => ({
      ...prev,
      [currentPersona]: createDefaultSession(currentPersona),
    }))
  }

  const handleCommand = async (queryText) => {
    const query = queryText.trim()
    if (!query) return

    const targetPersona = currentPersona
    const targetSession = sessions[targetPersona] || createDefaultSession(targetPersona)
    const updatedLogs = [...targetSession.logs, { type: 'user', text: query }]

    setSessions(prev => ({
      ...prev,
      [targetPersona]: {
        ...(prev[targetPersona] || createDefaultSession(targetPersona)),
        logs: updatedLogs,
      },
    }))
    setInput('')
    setProcessingByPersona(prev => ({ ...prev, [targetPersona]: true }))

    try {
      const history = updatedLogs
        .filter(l => l.type === 'user' || l.type === 'agent')
        .map(l => ({ role: l.type, text: l.text }))

      const res = await recruiterAgentService.queryGraph(query, targetPersona, history)

      setSessions(prev => {
        const current = prev[targetPersona] || createDefaultSession(targetPersona)
        return {
          ...prev,
          [targetPersona]: {
            logs: [
              ...current.logs,
              {
                type: 'agent',
                text: res.agentResponse,
                persona: targetPersona,
                nodesVisitedCount: res.visitedNodesCount,
                seedNodes: res.seedNodes,
                isServerless: res.isServerless,
                isLiveGemini: res.isLiveGemini,
              },
            ],
            latestTrace: res.graphTrace || null,
            visitedNodes: res.retrievedNodes || [],
          },
        }
      })
    } catch (err) {
      console.error('Terminal query error:', err)
    } finally {
      setProcessingByPersona(prev => ({ ...prev, [targetPersona]: false }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    handleCommand(input)
  }

  const kgData = recruiterAgentService.getKnowledgeGraph()
  const showGraphTraceForPersona = currentPersona !== 'Founder' && currentPersona !== 'HR Partner'
  const quickPrompts = PERSONA_QUICK_PROMPTS[currentPersona] || PERSONA_QUICK_PROMPTS.Founder
  const hasUserMessages = logs.some(l => l.type === 'user')

  return (
    <div className="view-enter min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-5">

      {/* Minimal Header */}
      <div className="text-center space-y-1.5 pt-2">
        <h1 className="font-serif italic text-3xl sm:text-5xl text-slate-900 font-normal leading-tight">
          Recruiter Agent
        </h1>
        <p className="font-sans text-xs sm:text-sm text-slate-500">
          Ask about Amaan&apos;s work, impact, or fit for your hiring requirements. Each persona keeps its own independent chat.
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

      {/* Backdrop when chat is expanded fullscreen */}
      {isExpanded && (
        <div
          onClick={() => setIsExpanded(false)}
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-xs"
        />
      )}

      {/* Extendable Chat Interface (independent session per persona) */}
      <div
        style={isExpanded ? undefined : { height: `${chatHeight}px` }}
        className={`overflow-hidden border shadow-sm bg-slate-900 flex flex-col transition-shadow ${
          isExpanded
            ? 'fixed inset-3 sm:inset-6 z-50 rounded-2xl border-slate-700 shadow-2xl'
            : 'rounded-2xl border-slate-200 relative'
        }`}
      >
        {/* Clean Minimal Terminal Header */}
        <div className="bg-slate-950/90 border-b border-slate-800 px-4 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex rounded-full h-2 w-2 bg-emerald-400 shrink-0" />
            <span className="font-mono text-xs font-semibold text-white truncate">
              {currentPersona} Terminal
            </span>
            <span className="hidden sm:inline text-[11px] font-mono text-slate-500">
              • Saved locally
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {isExpanded && (
              <div className="hidden md:block mr-2">
                <PersonaSelector
                  currentPersona={currentPersona}
                  onSelectPersona={setCurrentPersona}
                />
              </div>
            )}

            {hasUserMessages && (
              <button
                type="button"
                onClick={resetActiveSession}
                title={`Reset ${currentPersona} chat`}
                className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white text-[11px] font-mono flex items-center gap-1 transition-colors cursor-pointer"
              >
                <RotateCcw size={12} />
                <span className="hidden sm:inline">Clear</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsExpanded(prev => !prev)}
              title={isExpanded ? 'Exit full window (Esc)' : 'Expand chat window'}
              className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white text-[11px] font-mono flex items-center gap-1 transition-colors cursor-pointer"
            >
              {isExpanded ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
              <span>{isExpanded ? 'Collapse' : 'Expand'}</span>
            </button>
          </div>
        </div>

        {/* Messages Feed */}
        <div
          key={currentPersona}
          className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-4 font-sans text-sm text-slate-100"
        >
          {logs.map((log, index) => (
            <div key={`${currentPersona}-${index}`} className="animate-fadeIn">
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
                      {log.nodesVisitedCount > 0 && showGraphTraceForPersona && (
                        <span>{log.nodesVisitedCount} nodes</span>
                      )}
                    </div>
                  </div>

                  <MarkdownRenderer
                    content={log.text}
                    id={`agent-log-${currentPersona}-${index}`}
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
              <span>Thinking in {currentPersona} Mode...</span>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Compact Single-Row Suggested Prompts + Animated Input Bar */}
        <div className="bg-slate-950/90 border-t border-slate-800 px-4 pt-3 pb-3 space-y-2.5">
          {/* Single Horizontal Row of Short Persona-Specific Suggestion Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
            <span className="text-[11px] font-mono text-slate-500 shrink-0 mr-1">Try:</span>
            {quickPrompts.map((item, i) => (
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

        {/* Bottom Drag-to-Resize Handle (inline mode) */}
        {!isExpanded && (
          <div
            onPointerDown={startResize}
            title="Drag vertically to resize chat window"
            className={`h-3.5 bg-slate-950 border-t border-slate-800/80 flex items-center justify-center cursor-ns-resize select-none transition-colors ${
              isResizing ? 'bg-emerald-500/20 text-emerald-400' : 'text-slate-600 hover:text-slate-300 hover:bg-slate-900'
            }`}
          >
            <GripHorizontal size={14} />
          </div>
        )}
      </div>

      {/* Dismissible Floating System Specs Pop-up (Bottom-Right) */}
      {showStatusPopup && !isExpanded && (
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
