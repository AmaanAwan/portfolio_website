import { useState } from 'react'
import { Network, Database, Cpu, Sparkles, CheckCircle2, Layers } from 'lucide-react'

const TYPE_COLORS = {
  PROJECT: 'bg-emerald-50 text-emerald-900 border-emerald-200',
  TECHNOLOGY: 'bg-sky-50 text-sky-900 border-sky-200',
  TECHNIQUE: 'bg-purple-50 text-purple-900 border-purple-200',
  METRIC: 'bg-amber-50 text-amber-900 border-amber-200',
  ROLE: 'bg-slate-100 text-slate-900 border-slate-300',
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
    <div className="glass-panel-light p-5 rounded-3xl border border-slate-200 bg-white space-y-4 shadow-sm">
      {/* Visualizer Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <Network size={18} className="text-[#10B981]" />
          <div>
            <h3 className="text-sm font-sans font-bold text-slate-900 flex items-center gap-2">
              Graph RAG Entity Network
              <span className="text-[10px] font-mono font-normal px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                {nodes.length} Nodes • {edges.length} Edges
              </span>
            </h3>
            <p className="text-xs text-slate-500 font-sans">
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
                  ? 'bg-slate-900 text-white border-slate-900 font-semibold'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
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
                TYPE_COLORS[node.type] || 'bg-slate-50 border-slate-200 text-slate-700'
              } ${isVisited ? 'ring-2 ring-emerald-500 shadow-sm font-semibold' : ''} ${
                isSelected ? 'scale-[1.02] border-slate-900' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <Icon size={13} className="shrink-0" />
                <span className="text-[10px] font-mono uppercase tracking-wider opacity-70">
                  {node.type}
                </span>
              </div>
              <p className="font-sans text-xs font-semibold leading-tight text-slate-900 truncate">
                {node.label}
              </p>
            </button>
          )
        })}
      </div>

      {/* Selected Node Details Drawer */}
      {selectedNode && (
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-2 animate-fadeIn">
          <div className="flex items-center justify-between">
            <span className="font-mono font-bold text-slate-900 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#10B981]" />
              Entity: {selectedNode.label} ({selectedNode.type})
            </span>
            <button
              onClick={() => setSelectedNode(null)}
              className="text-slate-500 hover:text-slate-900 font-mono"
            >
              ✕ Close
            </button>
          </div>
          <p className="text-slate-700 leading-relaxed font-sans font-medium">
            {selectedNode.description || selectedNode.summary || selectedNode.detail || selectedNode.fit_reason || 'Connected knowledge entity in candidate graph.'}
          </p>
        </div>
      )}
    </div>
  )
}
