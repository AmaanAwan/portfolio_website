import { useState, useMemo, useEffect } from 'react'
import { PROJECTS_DATA } from '../data/projectsData.js'
import MermaidDiagram from '../components/MermaidDiagram.jsx'
import { 
  Search, X, ExternalLink, ChevronDown, ChevronUp, 
  Layers, Sparkles, Filter, CheckCircle2, Play, Code, RefreshCw, Star
} from 'lucide-react'

import { GithubIcon } from '../components/SocialIcons.jsx'

function CountUpNumber({ targetValue, decimals = 2, duration = 1400, prefix = '', suffix = '' }) {
  const [currentValue, setCurrentValue] = useState(0)

  useEffect(() => {
    let startTimestamp = null
    const target = parseFloat(targetValue)
    if (isNaN(target)) return

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp
      const progress = Math.min((timestamp - startTimestamp) / duration, 1)
      const easedProgress = 1 - Math.pow(1 - progress, 3)
      setCurrentValue(target * easedProgress)

      if (progress < 1) {
        requestAnimationFrame(step)
      }
    }

    requestAnimationFrame(step)
  }, [targetValue, duration])

  return (
    <span>
      {prefix}
      {currentValue.toFixed(decimals)}
      {suffix}
    </span>
  )
}

function AnimatedMetricValue({ value }) {
  const matchFloat = value.match(/^([\D]*)([\d.]+)([\D]*)$/)
  if (!matchFloat) return <span>{value}</span>

  const prefix = matchFloat[1]
  const numStr = matchFloat[2]
  const suffix = matchFloat[3]

  const num = parseFloat(numStr)
  if (isNaN(num)) return <span>{value}</span>

  const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0

  return (
    <CountUpNumber targetValue={num} decimals={decimals} prefix={prefix} suffix={suffix} />
  )
}

const DEFAULT_SANDBOX_MERMAID = `graph TD
    A[Client User Request] -->|REST / Webhook| B[FastAPI Gateway]
    B -->|Task Dispatch| C{Agent Orchestration Engine}
    C -->|Dense Vector Query| D[(FAISS Vector Index)]
    C -->|Tool Execution| E[MCP Server SSE Endpoint]
    D & E --> F[Grounded JSON Synthesis Output]`

export default function ArchitecturesView({ _onNavigate }) {
  const [selectedTags, setSelectedTags] = useState([])
  const [activeCategoryTab, setActiveCategoryTab] = useState('ALL')
  const [searchQuery, setSearchQuery] = useState('')
  const [isFilterExpanded, setIsFilterExpanded] = useState(false)
  
  // Project Exclusive Accordion Expanded State (all cards collapsed by default)
  const [expandedProjectId, setExpandedProjectId] = useState(null)

  // Inner Architecture Sub-Accordion state
  const [expandedArchitectures, setExpandedArchitectures] = useState({ jurisast: true, 'policy-red-team': true, creatorsflow: true })

  // Active Interactive Architecture Node State
  const [activeNodeMap, setActiveNodeMap] = useState({})

  // Custom Mermaid Code Sandbox State
  const [showSandbox, setShowSandbox] = useState(false)
  const [sandboxCode, setSandboxCode] = useState(DEFAULT_SANDBOX_MERMAID)

  // Extract all unique tags grouped by category
  const allIndustryTags = useMemo(() => {
    const tags = new Set()
    PROJECTS_DATA.forEach(p => p.industryTags.forEach(t => tags.add(t)))
    return Array.from(tags).sort()
  }, [])

  const allTechTags = useMemo(() => {
    const tags = new Set()
    PROJECTS_DATA.forEach(p => p.techTags.forEach(t => tags.add(t)))
    return Array.from(tags).sort()
  }, [])

  const allTechniqueTags = useMemo(() => {
    const tags = new Set()
    PROJECTS_DATA.forEach(p => p.techniqueTags.forEach(t => tags.add(t)))
    return Array.from(tags).sort()
  }, [])

  const toggleTag = (tag) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    )
  }

  const clearFilters = () => {
    setSelectedTags([])
    setSearchQuery('')
  }

  const toggleProjectCard = (id) => {
    setExpandedProjectId(prev => {
      const next = prev === id ? null : id
      if (next) {
        setTimeout(() => {
          const el = document.getElementById(`project-card-${next}`)
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
          }
        }, 50)
      }
      return next
    })
  }

  const isAllProjectsExpanded = Boolean(expandedProjectId)
  const toggleAllProjects = () => {
    setExpandedProjectId(prev => (prev ? null : (PROJECTS_DATA[0]?.id || null)))
  }

  const filteredProjects = useMemo(() => {
    return PROJECTS_DATA.filter(project => {
      const matchesSearch = searchQuery.trim() === '' || 
        project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase())

      if (!matchesSearch) return false

      if (selectedTags.length === 0) return true

      const allProjectTags = [
        ...project.industryTags,
        ...project.techTags,
        ...project.techniqueTags,
      ]

      return selectedTags.every(tag => allProjectTags.includes(tag))
    })
  }, [selectedTags, searchQuery])

  const toggleArchitecture = (id) => {
    setExpandedArchitectures(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const setActiveNode = (projectId, index) => {
    setActiveNodeMap(prev => ({ ...prev, [projectId]: index }))
  }

  return (
    <div className="view-enter min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">

      {/* View Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto pt-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 text-[#047857] border border-emerald-200 text-xs font-mono">
          <Sparkles size={14} />
          <span>VISUAL MERMAID DIAGRAMS &amp; SYSTEMS ARCHITECTURE</span>
        </div>
        <h1 className="font-serif italic text-4xl sm:text-6xl text-slate-900 font-normal leading-tight">
          Featured Projects &amp; Architectures
        </h1>
        <p className="font-sans text-sm sm:text-base text-slate-600 leading-relaxed">
          Interactive Mermaid architecture diagrams, production case studies, and engineering trade-offs filtered by <span className="text-purple-700 font-semibold">Industry</span>, <span className="text-sky-700 font-semibold">Technology</span>, and <span className="text-amber-700 font-semibold">Techniques</span>.
        </p>

        {/* Color Legend Bar & Custom Mermaid Playground Button */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono pt-2">
          <span className="flex items-center gap-1.5 text-purple-700">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
            Industry
          </span>
          <span className="flex items-center gap-1.5 text-sky-700">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
            Technology
          </span>
          <span className="flex items-center gap-1.5 text-amber-700">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            Technique
          </span>
          <span>•</span>
          <button
            onClick={() => setShowSandbox(!showSandbox)}
            className="flex items-center gap-1.5 text-emerald-700 font-bold hover:underline cursor-pointer"
          >
            <Code size={14} />
            <span>{showSandbox ? 'Hide Mermaid Code Sandbox' : 'Paste & Test Mermaid Code'}</span>
          </button>
        </div>
      </div>

      {/* MERMAID CODE TESTER SANDBOX */}
      {showSandbox && (
        <div className="glass-panel-light p-6 rounded-3xl border border-emerald-200 bg-emerald-50/40 space-y-4 animate-fadeIn shadow-sm">
          <div className="flex items-center justify-between border-b border-emerald-200 pb-3">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-emerald-600 text-white">
                <Code size={16} />
              </span>
              <div>
                <h3 className="font-sans font-bold text-sm text-slate-900">Mermaid Diagram Live Sandbox</h3>
                <p className="text-xs text-slate-600 font-sans">Paste any valid Mermaid diagram code below to visualize it instantly.</p>
              </div>
            </div>

            <button
              onClick={() => setSandboxCode(DEFAULT_SANDBOX_MERMAID)}
              className="flex items-center gap-1 px-3 py-1 rounded-lg bg-white border border-slate-200 text-xs font-mono text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <RefreshCw size={12} />
              <span>Reset Sample</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-mono font-semibold text-slate-700 block">MERMAID CODE INPUT:</label>
              <textarea
                value={sandboxCode}
                onChange={(e) => setSandboxCode(e.target.value)}
                rows={10}
                className="w-full p-4 rounded-2xl bg-slate-900 text-emerald-400 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 border border-slate-800 leading-relaxed"
                placeholder="Paste mermaid code here e.g. graph TD..."
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono font-semibold text-slate-700 block">RENDERED DIAGRAM OUTPUT:</label>
              <MermaidDiagram chart={sandboxCode} id="sandbox-diagram" />
            </div>
          </div>
        </div>
      )}

      {/* FILTER CONTROL PANEL */}
      <div className="glass-panel-light rounded-3xl border border-slate-200 shadow-sm overflow-hidden bg-white">
        <div className="p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50/50">
          <button
            onClick={() => setIsFilterExpanded(!isFilterExpanded)}
            className="flex items-center gap-3 text-left w-full sm:w-auto cursor-pointer group"
          >
            <div className="p-2.5 rounded-2xl bg-emerald-100 text-emerald-800 border border-emerald-200 group-hover:scale-105 transition-transform">
              <Filter size={18} />
            </div>
            <div>
              <span className="font-sans font-bold text-base text-slate-900 block">
                Filter Projects by Category &amp; Tags
              </span>
              <span className="font-mono text-xs text-slate-500">
                {selectedTags.length > 0
                  ? `${selectedTags.length} active filter(s) selected — Click to modify`
                  : 'Click to expand Industry, Technology, and Technique filters'}
              </span>
            </div>
          </button>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            {selectedTags.length > 0 && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-xs font-mono text-emerald-700 hover:underline cursor-pointer font-bold"
              >
                <X size={14} />
                <span>Clear ({selectedTags.length})</span>
              </button>
            )}

            <button
              onClick={() => setIsFilterExpanded(!isFilterExpanded)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-mono text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer shadow-sm"
            >
              <span>{isFilterExpanded ? 'Minimize Filters' : 'Expand Filters'}</span>
              {isFilterExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>
        </div>

        {isFilterExpanded && (
          <div className="p-6 pt-2 space-y-6 border-t border-slate-200 animate-fadeIn">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-4 border-b border-slate-200">
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="text"
                  placeholder="Search projects, techniques..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-full pl-10 pr-4 py-2 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 transition-colors"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
                {[
                  { id: 'ALL', label: 'All Categories' },
                  { id: 'INDUSTRY', label: 'Industry', color: 'text-purple-700' },
                  { id: 'TECHNOLOGY', label: 'Technology', color: 'text-sky-700' },
                  { id: 'TECHNIQUES', label: 'Techniques', color: 'text-amber-700' },
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveCategoryTab(tab.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer whitespace-nowrap ${
                      activeCategoryTab === tab.id
                        ? 'bg-slate-900 text-white font-semibold shadow-sm'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <span className={tab.color || ''}>{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {(activeCategoryTab === 'ALL' || activeCategoryTab === 'INDUSTRY') && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-purple-700">
                    <span className="w-2 h-2 rounded-full bg-purple-500" />
                    <span className="font-bold uppercase">Industry Tags</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {allIndustryTags.map(tag => {
                      const isSelected = selectedTags.includes(tag)
                      return (
                        <button
                          key={tag}
                          onClick={() => toggleTag(tag)}
                          className={`px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-purple-600 text-white font-semibold shadow-sm border border-purple-700'
                              : 'tag-industry-light hover:opacity-80'
                          }`}
                        >
                          {isSelected ? '✓ ' : '+ '}{tag}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {(activeCategoryTab === 'ALL' || activeCategoryTab === 'TECHNOLOGY') && (
                <div className="space-y-2 pt-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-sky-700">
                    <span className="w-2 h-2 rounded-full bg-sky-500" />
                    <span className="font-bold uppercase">Technology Tags</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {allTechTags.map(tag => {
                      const isSelected = selectedTags.includes(tag)
                      return (
                        <button
                          key={tag}
                          onClick={() => toggleTag(tag)}
                          className={`px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-sky-600 text-white font-bold shadow-sm border border-sky-700'
                              : 'tag-tech-light hover:opacity-80'
                          }`}
                        >
                          {isSelected ? '✓ ' : '+ '}{tag}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {(activeCategoryTab === 'ALL' || activeCategoryTab === 'TECHNIQUES') && (
                <div className="space-y-2 pt-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-amber-700">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    <span className="font-bold uppercase">Techniques (AI, Backend &amp; Infra)</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {allTechniqueTags.map(tag => {
                      const isSelected = selectedTags.includes(tag)
                      return (
                        <button
                          key={tag}
                          onClick={() => toggleTag(tag)}
                          className={`px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-amber-600 text-white font-bold shadow-sm border border-amber-700'
                              : 'tag-technique-light hover:opacity-80'
                          }`}
                        >
                          {isSelected ? '✓ ' : '+ '}{tag}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-xs font-mono px-2 text-slate-500">
        <span>PROJECT SHOWCASE ({filteredProjects.length} AVAILABLE)</span>
        <button
          onClick={toggleAllProjects}
          className="text-emerald-700 hover:underline cursor-pointer flex items-center gap-1 font-bold"
        >
          <span>{isAllProjectsExpanded ? 'Collapse All Projects' : 'Expand All Projects'}</span>
          {isAllProjectsExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {/* PROJECTS 2-COLUMN RESPONSIVE GRID WITH EXCLUSIVE ACCORDION */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {filteredProjects.length === 0 ? (
          <div className="lg:col-span-2 glass-panel-light p-12 rounded-3xl text-center space-y-4 border border-slate-200 bg-white">
            <div className="text-slate-400 font-mono text-sm">// NO MATCHING ARCHITECTURES FOUND</div>
            <p className="text-xs text-slate-500">Try clearing or adjusting your tag filters to view projects.</p>
            <button
              onClick={clearFilters}
              className="px-4 py-2 rounded-full bg-[#10B981] text-white font-mono text-xs font-bold hover:bg-slate-900 transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          filteredProjects.map((project) => {
            const StatusIcon = project.statusIcon
            const isCardExpanded = expandedProjectId === project.id
            const isArchExpanded = Boolean(expandedArchitectures[project.id])

            const previewIndustry = project.industryTags.slice(0, 2)
            const previewTech = project.techTags.slice(0, 3)
            const previewTechnique = project.techniqueTags.slice(0, 2)

            return (
              <article 
                key={project.id}
                id={`project-card-${project.id}`}
                className={`glass-panel-light rounded-3xl p-6 sm:p-8 space-y-5 transition-all duration-300 relative overflow-hidden bg-white flex flex-col justify-between ${
                  isCardExpanded ? 'lg:col-span-2 shadow-xl ring-2 ring-emerald-500/20' : 'lg:col-span-1 h-full hover:shadow-md'
                } ${
                  project.isFeatured
                    ? 'border-2 border-emerald-500/50 shadow-lg shadow-emerald-500/5 ring-1 ring-emerald-400/30'
                    : 'border border-slate-200 hover:border-slate-300'
                }`}
              >
                {/* Ambient Top Accent Bar for Flagships */}
                {project.isFeatured && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500" />
                )}

                <div className="space-y-4">
                  {/* Top Bar: Status Badges & Quick Action Links */}
                  <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {project.isFeatured && (
                        <span 
                          title="Featured Flagship Project"
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-mono font-bold shadow-xs"
                        >
                          <Star size={12} className="fill-amber-400 text-amber-500" />
                          <span>Featured</span>
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-50 border border-emerald-200 text-emerald-800">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        <StatusIcon size={13} />
                        <span>{project.statusLabel}</span>
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 hover:bg-slate-200 text-xs font-mono text-slate-800 transition-all font-semibold"
                          title="GitHub Repository"
                        >
                          <GithubIcon size={14} />
                          <span className="hidden sm:inline">GitHub</span>
                        </a>
                      )}
                      {project.links.demo && project.links.demo !== '#' && (
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#10B981] text-white font-bold text-xs font-mono hover:bg-slate-900 transition-all shadow-sm"
                          title="Live System"
                        >
                          <ExternalLink size={14} />
                          <span>Live System</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Full-width Title Row with Far-Right Expand/Collapse Arrow */}
                  <div 
                    onClick={() => toggleProjectCard(project.id)}
                    className="w-full flex items-start justify-between gap-4 cursor-pointer group select-none"
                  >
                    <div className="space-y-1 flex-1">
                      <h2 className="font-serif italic text-2xl sm:text-3xl text-slate-900 font-normal group-hover:text-[#10B981] transition-colors leading-tight">
                        {project.name}
                      </h2>
                      <p className="font-sans text-sm text-slate-600 font-medium leading-relaxed">
                        {project.tagline}
                      </p>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-emerald-100 text-slate-500 group-hover:text-emerald-700 border border-slate-200 group-hover:border-emerald-300 flex items-center justify-center transition-all shrink-0 mt-1 shadow-xs">
                      {isCardExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </div>
                </div>

                {!isCardExpanded ? (
                  <div className="flex-1 flex flex-col justify-between space-y-4 pt-1">
                    <div className="space-y-3">
                      {/* Tags Matrix Preview */}
                      <div className="flex flex-wrap gap-1.5 items-center">
                        {previewIndustry.map(tag => (
                          <span key={tag} className="tag-industry-light px-2.5 py-0.5 rounded-full text-xs font-mono font-medium">
                            {tag}
                          </span>
                        ))}
                        {previewTech.map(tag => (
                          <span key={tag} className="tag-tech-light px-2.5 py-0.5 rounded-full text-xs font-mono font-medium">
                            {tag}
                          </span>
                        ))}
                        {previewTechnique.map(tag => (
                          <span key={tag} className="tag-technique-light px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold">
                            {tag}
                          </span>
                        ))}
                        <span className="text-[11px] font-mono text-slate-500">
                          +{project.industryTags.length + project.techTags.length + project.techniqueTags.length - (previewIndustry.length + previewTech.length + previewTechnique.length)} more
                        </span>
                      </div>

                      <p className="font-sans text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                        {project.summary}
                      </p>

                      {/* Key Benchmark Metrics Quick View */}
                      {project.metrics && project.metrics.length > 0 && (
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          {project.metrics.slice(0, 2).map((metric, idx) => (
                            <div key={idx} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                              <span className="text-[10px] font-mono text-slate-500 block truncate">{metric.label}</span>
                              <span className="text-xs sm:text-sm font-bold font-mono text-slate-900 block truncate">
                                {metric.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => toggleProjectCard(project.id)}
                      className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-slate-900 hover:bg-emerald-600 text-white text-xs font-mono font-bold transition-all shadow-xs cursor-pointer group mt-auto"
                    >
                      <span className="flex items-center gap-2">
                        <Sparkles size={14} className="text-emerald-300" />
                        <span>Expand Full Architecture Blueprint</span>
                      </span>
                      <div className="flex items-center gap-1 text-slate-300 group-hover:text-white">
                        <span>Deep Dive</span>
                        <ChevronDown size={14} />
                      </div>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-8 animate-fadeIn pt-2">
                    <div className="space-y-2">
                      <div className="text-[11px] font-mono text-slate-500 uppercase tracking-wider">// CLASSIFIED TAGS MATRIX</div>
                      <div className="flex flex-wrap gap-2">
                        {project.industryTags.map(tag => (
                          <span key={tag} className="tag-industry-light px-3 py-1 rounded-full text-xs font-mono font-medium">
                            {tag}
                          </span>
                        ))}
                        {project.techTags.map(tag => (
                          <span key={tag} className="tag-tech-light px-3 py-1 rounded-full text-xs font-mono font-medium">
                            {tag}
                          </span>
                        ))}
                        {project.techniqueTags.map(tag => (
                          <span key={tag} className="tag-technique-light px-3 py-1 rounded-full text-xs font-mono font-semibold">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xs font-mono text-[#047857] uppercase tracking-widest font-bold">// SYSTEM OVERVIEW &amp; PROBLEM STATEMENT</h3>
                      <p className="font-sans text-sm sm:text-base text-slate-700 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                      <h3 className="text-xs font-mono text-slate-900 font-bold uppercase tracking-widest flex items-center gap-2">
                        <CheckCircle2 size={14} className="text-emerald-600" />
                        KEY HIGHLIGHTS &amp; DISTINGUISHING FEATURES
                      </h3>
                      <ul className="space-y-2.5">
                        {project.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                            <span className="text-emerald-600 font-mono mt-0.5">▸</span>
                            <span dangerouslySetInnerHTML={{ __html: highlight.replace(/text-white/g, 'text-slate-900') }} />
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Benchmark Metric Tiles */}
                    {project.metrics && project.metrics.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {project.metrics.map((metric, idx) => (
                          <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-200 hover:border-emerald-300 transition-colors">
                            <div className="text-xs font-mono text-slate-500">{metric.label}</div>
                            <div className="text-xl font-bold font-mono text-slate-900 my-1">
                              <AnimatedMetricValue value={metric.value} />
                            </div>
                            <div className="text-[11px] text-slate-600">{metric.detail}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* MERMAID VISUAL ARCHITECTURE DIAGRAM SECTION */}
                    {project.architecture && (
                      <div className="border-t border-slate-200 pt-6">
                        <div className="border border-slate-200 rounded-2xl bg-white overflow-hidden transition-all shadow-sm">
                          
                          <button
                            onClick={() => toggleArchitecture(project.id)}
                            className={`w-full flex items-center justify-between p-4 sm:p-5 text-left transition-colors cursor-pointer ${
                              isArchExpanded ? 'bg-slate-50 border-b border-slate-200' : 'hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <Layers size={18} className="text-[#10B981]" />
                              <div>
                                <span className="font-mono text-xs text-[#047857] font-bold block">// SYSTEM ARCHITECTURE SPECIFICATION</span>
                                <span className="font-sans text-sm text-slate-900 font-semibold">{project.architecture.title}</span>
                              </div>
                            </div>
                            <div className="text-xs font-mono text-slate-600 flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-slate-200">
                              <span>{isArchExpanded ? 'Hide Architecture' : 'View Architecture'}</span>
                              {isArchExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                            </div>
                          </button>

                          {isArchExpanded && (
                            <div className="p-6 space-y-6 bg-slate-50/50 font-mono text-xs animate-fadeIn">
                              <p className="text-sm text-slate-600 font-sans">
                                {project.architecture.description}
                              </p>

                              {/* MERMAID DIAGRAM COMPONENT */}
                              {project.architecture.mermaidCode && (
                                <MermaidDiagram 
                                  chart={project.architecture.mermaidCode} 
                                  id={`mermaid-${project.id}`} 
                                />
                              )}

                              {/* Pipeline Stepper Nodes */}
                              {project.architecture.nodes && (
                                <div className="space-y-4 pt-2">
                                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                                    <div className="text-xs text-slate-900 font-bold uppercase flex items-center gap-2">
                                      <Play size={12} className="text-emerald-600" />
                                      <span>PIPELINE STAGE DETAILS</span>
                                    </div>
                                  </div>

                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {project.architecture.nodes.map((node, i) => (
                                      <div 
                                        key={i}
                                        className="p-4 rounded-xl border border-slate-200 bg-white hover:border-emerald-300 hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200 space-y-2"
                                      >
                                        <div className="flex items-center justify-between">
                                          <div className="text-slate-900 font-bold flex items-center gap-2">
                                            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold">
                                              Step {i + 1}
                                            </span>
                                            <span className="text-slate-900 text-sm font-semibold">{node.title.replace(/^\s*\d+[\.\:\-\s]+/, '')}</span>
                                          </div>
                                        </div>
                                        <div className="text-[11px] leading-relaxed font-sans text-slate-600">
                                          {node.text}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {project.tradeoffs && (
                                <div className="pt-4 border-t border-slate-200 text-slate-600 font-sans text-xs">
                                  <span className="text-[#047857] font-mono font-bold block mb-1">// ENGINEERING TRADE-OFFS &amp; RATIONALE</span>
                                  <span>{project.tradeoffs}</span>
                                </div>
                              )}

                            </div>
                          )}

                        </div>
                      </div>
                    )}

                    <div className="pt-2 flex justify-end">
                      <button
                        onClick={() => toggleProjectCard(project.id)}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-mono text-slate-600 transition-colors cursor-pointer font-medium"
                      >
                        <span>Collapse Architecture Blueprint</span>
                        <ChevronUp size={14} />
                      </button>
                    </div>

                  </div>
                )}

              </article>
            )
          })
        )}
      </div>

    </div>
  )
}
