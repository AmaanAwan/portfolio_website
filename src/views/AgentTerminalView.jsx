import { useState, useEffect, useRef } from 'react'
import { Sparkles, Send, Network, FileText, Bot, RefreshCw, Construction, CheckCircle2 } from 'lucide-react'
import { recruiterAgentService } from '../services/recruiterAgentService.js'
import PersonaSelector from '../components/PersonaSelector.jsx'
import GraphRagVisualizer from '../components/GraphRagVisualizer.jsx'
import JdFitAnalyzerModal from '../components/JdFitAnalyzerModal.jsx'
import InDevelopmentModal from '../components/InDevelopmentModal.jsx'
import MermaidDiagram from '../components/MermaidDiagram.jsx'

const INITIAL_LOGS = [
  { type: 'system', text: 'Initializing Google Agent Development Kit (ADK) & GenAI Engine [v2.6.0]...' },
  { type: 'system', text: 'Loaded Reconstructed Graph RAG Index: 6 Projects, 5 Roles, 25+ Skills & Techniques' },
  { type: 'system', text: 'Connected to Vercel Serverless / Google Cloud ADK API [/api/chat]' },
  { type: 'agent', text: "Hello! I am Muhammad Amaan's Autonomous Recruiter Agent powered by Google ADK, Gemini, and Graph RAG. Select a Recruiter Persona above, inspect the reconstructed Entity Graph, or ask me about his technical architectures, PyTorch fine-tuning, system concurrency, or availability!" },
]

export default function AgentTerminalView({ _onNavigate }) {
  const [logs, setLogs] = useState(INITIAL_LOGS)
  const [input, setInput] = useState('')
  const [currentPersona, setCurrentPersona] = useState('Tech Lead')
  const [isProcessing, setIsProcessing] = useState(false)
  const [showGraph, setShowGraph] = useState(false)
  const [isJdModalOpen, setIsJdModalOpen] = useState(false)
  const [isInDevModalOpen, setIsInDevModalOpen] = useState(false)
  const [latestTrace, setLatestTrace] = useState(null)
  const [visitedNodes, setVisitedNodes] = useState([])

  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [logs, latestTrace])

  const handleCommand = async (queryText) => {
    const query = queryText.trim()
    if (!query) return

    setLogs(prev => [...prev, { type: 'user', text: query }])
    setInput('')
    setIsProcessing(true)

    try {
      const res = await recruiterAgentService.queryGraph(query, currentPersona)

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

  return (
    <div className="view-enter min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8">

      {/* Top Serverless Status Banner */}
      <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-emerald-950 shadow-sm animate-fadeIn">
        <div className="flex items-center gap-2.5">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <div className="flex items-center gap-1.5 font-bold">
            <Bot size={14} className="text-emerald-700" />
            <span>GOOGLE ADK RECRUITER AGENT (VERCEL SERVERLESS ENGINE)</span>
          </div>
          <span className="hidden sm:inline text-slate-600">— Native Tool-Calling &amp; Graph RAG Active.</span>
        </div>
        <button
          onClick={() => setIsInDevModalOpen(true)}
          className="px-3 py-1 rounded-lg bg-emerald-200/70 hover:bg-emerald-300/80 text-emerald-950 text-[11px] font-semibold transition-colors cursor-pointer flex items-center gap-1"
        >
          <span>Architecture Specs</span>
        </button>
      </div>

      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-[#047857] border border-emerald-200 text-xs font-mono shadow-sm">
          <Bot size={14} />
          <span>GOOGLE AGENT DEVELOPMENT KIT (ADK) &amp; GENAI SDK ENGINE</span>
        </div>
        <h1 className="font-serif italic text-4xl sm:text-6xl text-slate-900 font-normal leading-tight">
          Autonomous Recruiter Agent
        </h1>
        <p className="font-sans text-xs sm:text-sm text-slate-600">
          Multi-Persona Graph RAG agent with autonomous tool calling, multi-hop entity reasoning, and real-time Job Description fit analysis.
        </p>
      </div>

      {/* Persona Selection Bar */}
      <PersonaSelector
        currentPersona={currentPersona}
        onSelectPersona={setCurrentPersona}
      />

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowGraph(!showGraph)}
            className={`px-4 py-2 rounded-xl text-xs font-mono flex items-center gap-2 transition-all cursor-pointer border shadow-sm ${
              showGraph
                ? 'bg-emerald-100 text-emerald-800 border-emerald-300 font-semibold'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Network size={15} />
            {showGraph ? 'Hide Graph Visualizer' : 'Inspect Knowledge Graph'}
          </button>
        </div>

        <button
          onClick={() => setIsJdModalOpen(true)}
          className="px-4 py-2 rounded-xl bg-[#10B981] text-white font-mono text-xs font-bold flex items-center gap-2 hover:bg-slate-900 transition-colors cursor-pointer shadow-sm"
        >
          <FileText size={15} />
          Evaluate Job Description (JD) Fit
        </button>
      </div>

      {/* Graph Visualizer Drawer */}
      {showGraph && (
        <GraphRagVisualizer
          kgData={kgData}
          onSelectNodeQuery={handleCommand}
          visitedNodes={visitedNodes}
        />
      )}

      {/* Quick Prompts */}
      <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono">
        <span className="text-slate-500 font-bold">Suggested Recruiter Prompts:</span>
        {[
          'Explain Policy Red-Teaming multi-agent architecture',
          'How does CreatorsFlow handle OAuth concurrency & race conditions?',
          'What is his fine-tuned SPECTER2 retrieval accuracy?',
          'Explain ResMind dual vector space architecture',
          'Evaluate for 0-to-1 AI Systems Architect role',
          'Tell me about his GDG leadership & Agile & Metric incubator',
        ].map((prompt, i) => (
          <button
            key={i}
            onClick={() => handleCommand(prompt)}
            className="px-3 py-1.5 rounded-full bg-white border border-slate-200 hover:border-emerald-300 text-slate-600 hover:text-emerald-800 transition-colors cursor-pointer shadow-sm"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Terminal Agent Interface */}
      <div className="glass-panel-light rounded-3xl overflow-hidden border border-slate-200 shadow-sm bg-white flex flex-col min-h-[520px]">

        {/* Terminal Title Bar */}
        <div className="bg-slate-900 px-5 py-3 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
            <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
            <span className="ml-2 font-mono text-xs text-slate-300">
              google_adk_recruiter_agent_v2.6.py
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono text-slate-300">
            <span className="hidden sm:flex items-center gap-1 text-emerald-400 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Serverless Google ADK Microservice Operational
            </span>
            <span>Persona: <strong className="text-white">{currentPersona}</strong></span>
          </div>
        </div>

        {/* Console Log Scroll Box */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4 font-mono text-xs sm:text-sm bg-slate-900 text-slate-100">
          {logs.map((log, index) => (
            <div key={index} className="space-y-1 animate-fadeIn">
              {log.type === 'system' && (
                <div className="text-slate-400 flex items-center gap-2">
                  <span className="text-emerald-400">[SYSTEM]</span>
                  <span>{log.text}</span>
                </div>
              )}

              {log.type === 'user' && (
                <div className="flex items-start gap-2 text-white bg-slate-800/80 p-3 rounded-2xl border border-slate-700">
                  <span className="text-emerald-400 font-bold">$ recruiter_query:</span>
                  <span className="font-semibold">{log.text}</span>
                </div>
              )}

              {log.type === 'agent' && (
                <div className="space-y-2 bg-slate-950 p-4.5 rounded-2xl border border-emerald-500/30 shadow-md">
                  <div className="flex items-center justify-between text-xs text-emerald-400 border-b border-slate-800 pb-2">
                    <span className="flex items-center gap-2 font-bold">
                      <Sparkles size={14} />
                      Google ADK Agent ({log.persona || currentPersona} Persona)
                    </span>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400">
                      {log.isLiveGemini && (
                        <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 font-semibold flex items-center gap-1">
                          <CheckCircle2 size={11} />
                          Live Gemini 2.5
                        </span>
                      )}
                      {log.isServerless && (
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 font-semibold">
                          Serverless API
                        </span>
                      )}
                      {log.nodesVisitedCount > 0 && (
                        <span>Graph Traversal: {log.nodesVisitedCount} Nodes</span>
                      )}
                    </div>
                  </div>

                  {(() => {
                    const mermaidMatch = log.text.match(/```mermaid([\s\S]*?)```/)
                    if (mermaidMatch) {
                      const textBefore = log.text.split(/```mermaid[\s\S]*?```/)[0]
                      const textAfter = log.text.split(/```mermaid[\s\S]*?```/)[1]
                      const chartCode = mermaidMatch[1].trim()

                      return (
                        <div className="space-y-3">
                          {textBefore && (
                            <p className="whitespace-pre-wrap font-sans text-sm text-slate-200 leading-relaxed">
                              {textBefore}
                            </p>
                          )}
                          <MermaidDiagram chart={chartCode} id={`agent-mermaid-${index}`} />
                          {textAfter && (
                            <p className="whitespace-pre-wrap font-sans text-sm text-slate-200 leading-relaxed">
                              {textAfter}
                            </p>
                          )}
                        </div>
                      )
                    }

                    return (
                      <p className="whitespace-pre-wrap font-sans text-sm text-slate-200 leading-relaxed">
                        {log.text}
                      </p>
                    )
                  })()}
                </div>
              )}
            </div>
          ))}

          {/* Real-time Thought Process Trace */}
          {latestTrace && latestTrace.length > 0 && (
            <div className="p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700 space-y-2 font-mono text-xs">
              <div className="text-emerald-400 font-bold flex items-center gap-2">
                <Network size={14} />
                Graph RAG Traversal Trace (Multi-Hop Traversal):
              </div>
              <div className="space-y-1 text-slate-300 pl-2">
                {latestTrace.map((t, idx) => (
                  <div key={idx} className="flex items-center gap-1.5">
                    <span className="text-white font-semibold">{t.from}</span>
                    <span className="text-emerald-400">──[{t.relation}]──►</span>
                    <span className="text-white font-semibold">{t.to}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {isProcessing && (
            <div className="flex items-center gap-2 text-emerald-400 animate-pulse">
              <RefreshCw size={14} className="animate-spin" />
              <span>Querying Google ADK &amp; Serverless Graph RAG Engine...</span>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Command Input Bar */}
        <form onSubmit={handleSubmit} className="p-4 bg-slate-800 border-t border-slate-700 flex items-center gap-2">
          <span className="text-emerald-400 font-mono font-bold pl-2">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask Amaan's Recruiter Agent (${currentPersona} Mode)...`}
            className="flex-1 bg-transparent border-none outline-none font-mono text-xs sm:text-sm text-white placeholder-slate-400 px-2"
          />
          <button
            type="submit"
            disabled={!input.trim() || isProcessing}
            className="p-2.5 rounded-xl bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors disabled:opacity-40 cursor-pointer font-bold"
          >
            <Send size={16} />
          </button>
        </form>

      </div>

      {/* JD Fit Analyzer Modal */}
      <JdFitAnalyzerModal
        isOpen={isJdModalOpen}
        onClose={() => setIsJdModalOpen(false)}
      />

      {/* In Development / Specs Modal */}
      <InDevelopmentModal
        isOpen={isInDevModalOpen}
        onClose={() => setIsInDevModalOpen(false)}
      />

    </div>
  )
}
