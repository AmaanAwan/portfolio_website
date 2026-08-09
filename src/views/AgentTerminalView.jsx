import { useState, useEffect, useRef } from 'react'
import { Sparkles, Send, Network, FileText, Bot, RefreshCw } from 'lucide-react'
import { recruiterAgentService } from '../services/recruiterAgentService.js'
import PersonaSelector from '../components/PersonaSelector.jsx'
import GraphRagVisualizer from '../components/GraphRagVisualizer.jsx'
import JdFitAnalyzerModal from '../components/JdFitAnalyzerModal.jsx'

const INITIAL_LOGS = [
  { type: 'system', text: 'Initializing Google Agent Development Kit (ADK) Session [v2.5.0]...' },
  { type: 'system', text: 'Loaded Graph RAG Index: agent/knowledge_graph.json (35 nodes, 22 edges)' },
  { type: 'agent', text: "Hello! I am Muhammad Amaan's Autonomous Recruiter Agent powered by Google ADK and Graph RAG. Select a Recruiter Persona above, explore the Entity Graph, or ask me about his technical architecture, PyTorch fine-tuning, or availability!" },
]

export default function AgentTerminalView({ _onNavigate }) {
  const [logs, setLogs] = useState(INITIAL_LOGS)
  const [input, setInput] = useState('')
  const [currentPersona, setCurrentPersona] = useState('Tech Lead')
  const [isProcessing, setIsProcessing] = useState(false)
  const [showGraph, setShowGraph] = useState(false)
  const [isJdModalOpen, setIsJdModalOpen] = useState(false)
  const [latestTrace, setLatestTrace] = useState(null)
  const [visitedNodes, setVisitedNodes] = useState([])

  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [logs, latestTrace])

  const handleCommand = (queryText) => {
    const query = queryText.trim()
    if (!query) return

    setLogs(prev => [...prev, { type: 'user', text: query }])
    setInput('')
    setIsProcessing(true)

    setTimeout(() => {
      const res = recruiterAgentService.queryGraph(query, currentPersona)
      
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
        }
      ])
      setIsProcessing(false)
    }, 450)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    handleCommand(input)
  }

  const kgData = recruiterAgentService.getKnowledgeGraph()

  return (
    <div className="view-enter min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00FF88]/10 text-[#00FF88] border border-[#00FF88]/30 text-xs font-mono shadow-[0_0_15px_rgba(0,255,136,0.15)]">
          <Bot size={14} />
          <span>GOOGLE AGENT DEVELOPMENT KIT (ADK) RECRUITER ENGINE</span>
        </div>
        <h1 className="font-serif italic text-4xl sm:text-6xl text-white font-normal leading-tight">
          Autonomous Recruiter Agent
        </h1>
        <p className="font-sans text-xs sm:text-sm text-[#A0ABA5]">
          Multi-Persona Graph RAG agent powered by Google ADK &amp; Gemini models. Graph traversal engine with instant job description alignment evaluation.
        </p>
      </div>

      {/* Persona Selection Bar */}
      <PersonaSelector
        currentPersona={currentPersona}
        onSelectPersona={setCurrentPersona}
      />

      {/* Action Buttons (Graph Visualizer Toggle & JD Fit Analyzer) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowGraph(!showGraph)}
            className={`px-4 py-2 rounded-xl text-xs font-mono flex items-center gap-2 transition-all cursor-pointer border ${
              showGraph
                ? 'bg-[#00FF88]/20 text-[#00FF88] border-[#00FF88]/40 font-semibold'
                : 'bg-white/5 border-white/10 text-[#A0ABA5] hover:text-[#E0E6E3]'
            }`}
          >
            <Network size={15} />
            {showGraph ? 'Hide Graph Visualizer' : 'Inspect Knowledge Graph'}
          </button>
        </div>

        <button
          onClick={() => setIsJdModalOpen(true)}
          className="px-4 py-2 rounded-xl bg-[#00FF88] text-[#060908] font-mono text-xs font-bold flex items-center gap-2 hover:bg-[#00FF88]/90 transition-colors cursor-pointer shadow-[0_0_15px_rgba(0,255,136,0.25)]"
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
        <span className="text-[#808C86] font-bold">Suggested Recruiter Prompts:</span>
        {[
          'How does CreatorsFlow handle OAuth race conditions?',
          'What is his fine-tuned SPECTER2 retrieval accuracy?',
          'Explain ResMind dual vector space architecture',
          'Evaluate for Senior Full-Stack AI Engineer role',
          'Tell me about his GDG leadership & education',
        ].map((prompt, i) => (
          <button
            key={i}
            onClick={() => handleCommand(prompt)}
            className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-[#00FF88]/40 text-[#A0ABA5] hover:text-[#00FF88] transition-colors cursor-pointer"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Terminal Agent Interface */}
      <div className="glass-panel rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-[#080D0B] flex flex-col min-h-[500px]">
        
        {/* Terminal Title Bar */}
        <div className="bg-[#0C1210] px-5 py-3 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
            <span className="ml-2 font-mono text-xs text-[#A0ABA5]">
              google_adk_recruiter_agent_v2.5.py
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono text-[#A0ABA5]">
            <span className="hidden sm:inline text-[#00FF88]">● GCP Cloud Run Serverless Target</span>
            <span>Persona: <strong className="text-white">{currentPersona}</strong></span>
          </div>
        </div>

        {/* Console Log Scroll Box */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4 font-mono text-xs sm:text-sm">
          {logs.map((log, index) => (
            <div key={index} className="space-y-1 animate-fadeIn">
              {log.type === 'system' && (
                <div className="text-[#808C86] flex items-center gap-2">
                  <span>[SYSTEM]</span>
                  <span>{log.text}</span>
                </div>
              )}

              {log.type === 'user' && (
                <div className="flex items-start gap-2 text-white bg-white/5 p-3 rounded-2xl border border-white/10">
                  <span className="text-[#00FF88] font-bold">$ recruiter_query:</span>
                  <span className="font-semibold">{log.text}</span>
                </div>
              )}

              {log.type === 'agent' && (
                <div className="space-y-2 bg-[#040706] p-4.5 rounded-2xl border border-[#00FF88]/25 shadow-lg">
                  <div className="flex items-center justify-between text-xs text-[#00FF88] border-b border-white/10 pb-2">
                    <span className="flex items-center gap-2 font-bold">
                      <Sparkles size={14} />
                      ADK Agent ({log.persona || currentPersona} Persona)
                    </span>
                    {log.nodesVisitedCount > 0 && (
                      <span className="text-[11px] text-[#A0ABA5]">
                        Graph Traversal: {log.nodesVisitedCount} Nodes Visited
                      </span>
                    )}
                  </div>

                  <p className="whitespace-pre-wrap font-sans text-sm text-[#E0E6E3] leading-relaxed">
                    {log.text}
                  </p>
                </div>
              )}
            </div>
          ))}

          {/* Real-time Thought Process Trace */}
          {latestTrace && latestTrace.length > 0 && (
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-2 font-mono text-xs">
              <div className="text-[#00FF88] font-bold flex items-center gap-2">
                <Network size={14} />
                Graph RAG Traversal Trace (Multi-Hop Traversal):
              </div>
              <div className="space-y-1 text-[#A0ABA5] pl-2">
                {latestTrace.map((t, idx) => (
                  <div key={idx} className="flex items-center gap-1.5">
                    <span className="text-white font-semibold">{t.from}</span>
                    <span className="text-[#00FF88]">──[{t.relation}]──►</span>
                    <span className="text-white font-semibold">{t.to}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {isProcessing && (
            <div className="flex items-center gap-2 text-[#00FF88] animate-pulse">
              <RefreshCw size={14} className="animate-spin" />
              <span>Querying Graph RAG &amp; Gemini Agent Engine...</span>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Command Input Bar */}
        <form onSubmit={handleSubmit} className="p-4 bg-[#0C1210] border-t border-white/10 flex items-center gap-2">
          <span className="text-[#00FF88] font-mono font-bold pl-2">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask Amaan's Recruiter Agent (${currentPersona} Mode)...`}
            className="flex-1 bg-transparent border-none outline-none font-mono text-xs sm:text-sm text-white placeholder-[#A0ABA5]/50 px-2"
          />
          <button
            type="submit"
            disabled={!input.trim() || isProcessing}
            className="p-2.5 rounded-xl bg-[#00FF88] text-[#060908] hover:bg-[#00FF88]/90 transition-colors disabled:opacity-40 cursor-pointer font-bold"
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

    </div>
  )
}
