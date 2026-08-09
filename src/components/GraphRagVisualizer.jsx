import { useState } from 'react'
import { Network, Database, Cpu, Sparkles, CheckCircle2, Layers } from 'lucide-react'

const TYPE_COLORS = {
  PROJECT: 'bg-[#00FF88]/15 text-[#00FF88] border-[#00FF88]/40',
  TECHNOLOGY: 'bg-sky-500/15 text-sky-400 border-sky-500/40',
  TECHNIQUE: 'bg-purple-500/15 text-purple-400 border-purple-500/40',
  METRIC: 'bg-amber-500/15 text-amber-400 border-amber-500/40',
  ROLE: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/40',
}

const TYPE_ICONS = {
  PROJECT: Database,
  TECHNOLOGY: Cpu,
  TECHNIQUE: Sparkles,
  METRIC: CheckCircle2,
  ROLE: Layers,
}

export default function GraphRagVisualizer({ kgData, onSelectNodeQuery, visitedNodes = [] }) {
  const [filterType, setFilterType] = useState('ALL')
  const [selectedNode, setSelectedNode] = useState(null)

  const nodes = kgData?.nodes || []
  const edges = kgData?.edges || []

  const filteredNodes = filterType === 'ALL' ? nodes : nodes.filter(n => n.type === filterType)

  const visitedSet = new Set(visitedNodes.map(n => n.id || n.label))

  return (
    <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-4">
      {/* Visualizer Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Network size={18} className="text-[#00FF88]" />
          <div>
            <h3 className="text-sm font-sans font-bold text-white flex items-center gap-2">
              Graph RAG Entity Network
              <span className="text-[10px] font-mono font-normal px-2 py-0.5 rounded-full bg-[#00FF88]/10 text-[#00FF88] border border-[#00FF88]/30">
                {nodes.length} Nodes • {edges.length} Edges
              </span>
            </h3>
            <p className="text-xs text-[#A0ABA5]">
              Explore candidate knowledge graph nodes &amp; multi-hop relationships.
            </p>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
          {['ALL', 'PROJECT', 'TECHNOLOGY', 'TECHNIQUE', 'METRIC', 'ROLE'].map(type => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                filterType === type
                  ? 'bg-[#00FF88]/20 text-[#00FF88] border-[#00FF88]/40 font-semibold'
                  : 'bg-white/5 border-white/10 text-[#A0ABA5] hover:text-[#E0E6E3]'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Entity Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 max-h-64 overflow-y-auto pr-1">
        {filteredNodes.map(node => {
          const Icon = TYPE_ICONS[node.type] || Database
          const isVisited = visitedSet.has(node.id) || visitedSet.has(node.label)
          const isSelected = selectedNode?.id === node.id

          return (
            <button
              key={node.id}
              onClick={() => {
                setSelectedNode(node)
                if (onSelectNodeQuery) {
                  onSelectNodeQuery(node.label)
                }
              }}
              className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between space-y-1.5 ${
                TYPE_COLORS[node.type] || 'bg-white/5 border-white/10 text-[#A0ABA5]'
              } ${isVisited ? 'ring-2 ring-[#00FF88] shadow-[0_0_12px_rgba(0,255,136,0.3)]' : ''} ${
                isSelected ? 'scale-[1.02] border-white' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <Icon size={13} className="shrink-0" />
                <span className="text-[10px] font-mono uppercase tracking-wider opacity-70">
                  {node.type}
                </span>
              </div>
              <p className="font-sans text-xs font-semibold leading-tight text-white truncate">
                {node.label}
              </p>
            </button>
          )
        })}
      </div>

      {/* Selected Node Details Drawer */}
      {selectedNode && (
        <div className="bg-[#0C1210] p-4 rounded-2xl border border-white/15 text-xs space-y-2 animate-fadeIn">
          <div className="flex items-center justify-between">
            <span className="font-mono font-bold text-[#00FF88] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00FF88]" />
              Entity: {selectedNode.label} ({selectedNode.type})
            </span>
            <button
              onClick={() => setSelectedNode(null)}
              className="text-[#A0ABA5] hover:text-white font-mono"
            >
              ✕ Close
            </button>
          </div>
          <p className="text-[#D0D8D4] leading-relaxed">
            {selectedNode.description || selectedNode.summary || selectedNode.detail || selectedNode.fit_reason || 'Connected knowledge entity in candidate graph.'}
          </p>
        </div>
      )}
    </div>
  )
}
