import { useState, useMemo, useEffect } from 'react'
import { PROJECTS_DATA } from '../data/projectsData.js'
import { 
  Search, X, ExternalLink, ChevronDown, ChevronUp, 
  Layers, Sparkles, Filter, CheckCircle2, Play
} from 'lucide-react'

function GithubIcon({ size = 14, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function CountUpNumber({ targetValue, decimals = 2, duration = 1400, prefix = '', suffix = '' }) {
  const [currentValue, setCurrentValue] = useState(0)

  useEffect(() => {
    let startTimestamp = null
    const target = parseFloat(targetValue)
    if (isNaN(target)) return

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp
      const progress = Math.min((timestamp - startTimestamp) / duration, 1)
      const easedProgress = 1 - Math.pow(1 - progress, 3) // cubic ease-out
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

export default function ArchitecturesView({ _onNavigate }) {
  const [selectedTags, setSelectedTags] = useState([])
  const [activeCategoryTab, setActiveCategoryTab] = useState('ALL')
  const [searchQuery, setSearchQuery] = useState('')
  const [isFilterExpanded, setIsFilterExpanded] = useState(false)
  
  // Project Whole-Card Collapsed State (DEFAULT: ALL COLLAPSED)
  const [expandedProjects, setExpandedProjects] = useState({})

  // Inner Architecture Sub-Accordion state
  const [expandedArchitectures, setExpandedArchitectures] = useState({ creatorsflow: true, specter2_finetune: true, resmind: true })

  // Recommendation 1: Active Interactive Architecture Node State
  const [activeNodeMap, setActiveNodeMap] = useState({})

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
    setExpandedProjects(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const isAllProjectsExpanded = PROJECTS_DATA.length > 0 && PROJECTS_DATA.every(p => expandedProjects[p.id])
  const toggleAllProjects = () => {
    const nextState = !isAllProjectsExpanded
    const updated = {}
    PROJECTS_DATA.forEach(p => { updated[p.id] = nextState })
    setExpandedProjects(updated)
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
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00FF88]/10 text-[#00FF88] border border-[#00FF88]/20 text-xs font-mono">
          <Sparkles size={14} />
          <span>CURATED ENGINEERING CASE STUDIES &amp; SYSTEMS</span>
        </div>
        <h1 className="font-serif italic text-4xl sm:text-6xl text-white font-normal leading-tight">
          Featured Projects &amp; Architectures
        </h1>
        <p className="font-sans text-sm sm:text-base text-[#A0ABA5] leading-relaxed">
          Filter through production-grade SaaS platforms, academic literature AI, and threat detection models by <span className="text-[#D8B4FE] font-medium">Industry</span>, <span className="text-[#7DD3FC] font-medium">Technology</span>, and <span className="text-[#FCD34D] font-medium">Techniques</span>.
        </p>

        {/* Color Legend Bar */}
        <div className="flex items-center justify-center gap-4 text-xs font-mono pt-2">
          <span className="flex items-center gap-1.5 text-[#D8B4FE]">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-400" />
            Industry
          </span>
          <span className="flex items-center gap-1.5 text-[#7DD3FC]">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
            Technology
          </span>
          <span className="flex items-center gap-1.5 text-[#FCD34D]">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            Technique
          </span>
        </div>
      </div>

      {/* FILTER CONTROL PANEL */}
      <div className="glass-panel rounded-3xl border border-white/10 shadow-2xl overflow-hidden transition-all">
        <div className="p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/[0.02]">
          <button
            onClick={() => setIsFilterExpanded(!isFilterExpanded)}
            className="flex items-center gap-3 text-left w-full sm:w-auto cursor-pointer group"
          >
            <div className="p-2.5 rounded-2xl bg-[#00FF88]/10 text-[#00FF88] border border-[#00FF88]/20 group-hover:scale-105 transition-transform">
              <Filter size={18} />
            </div>
            <div>
              <span className="font-sans font-bold text-base text-white block">
                Filter Projects by Category &amp; Tags
              </span>
              <span className="font-mono text-xs text-[#A0ABA5]">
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
                className="flex items-center gap-1 text-xs font-mono text-[#00FF88] hover:underline cursor-pointer"
              >
                <X size={14} />
                <span>Clear ({selectedTags.length})</span>
              </button>
            )}

            <button
              onClick={() => setIsFilterExpanded(!isFilterExpanded)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 border border-white/15 text-xs font-mono text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <span>{isFilterExpanded ? 'Minimize Filters' : 'Expand Filters'}</span>
              {isFilterExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>
        </div>

        {isFilterExpanded && (
          <div className="p-6 pt-2 space-y-6 border-t border-white/10 animate-fadeIn">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#808C86]" size={16} />
                <input
                  type="text"
                  placeholder="Search projects, techniques..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 text-xs sm:text-sm text-white placeholder-[#808C86] focus:outline-none focus:border-[#00FF88]/50 transition-colors"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#808C86] hover:text-white"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
                {[
                  { id: 'ALL', label: 'All Categories' },
                  { id: 'INDUSTRY', label: 'Industry', color: 'text-[#D8B4FE]' },
                  { id: 'TECHNOLOGY', label: 'Technology', color: 'text-[#7DD3FC]' },
                  { id: 'TECHNIQUES', label: 'Techniques', color: 'text-[#FCD34D]' },
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveCategoryTab(tab.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer whitespace-nowrap ${
                      activeCategoryTab === tab.id
                        ? 'bg-white/15 text-white font-semibold border border-white/30'
                        : 'text-[#A0ABA5] hover:text-white hover:bg-white/5'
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
                  <div className="flex items-center gap-2 text-xs font-mono text-[#D8B4FE]">
                    <span className="w-2 h-2 rounded-full bg-purple-400" />
                    <span className="font-semibold uppercase">Industry Tags</span>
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
                              ? 'bg-purple-500 text-white font-semibold shadow-[0_0_12px_rgba(168,85,247,0.4)] border border-purple-400'
                              : 'tag-industry hover:opacity-80'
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
                  <div className="flex items-center gap-2 text-xs font-mono text-[#7DD3FC]">
                    <span className="w-2 h-2 rounded-full bg-sky-400" />
                    <span className="font-semibold uppercase">Technology Tags</span>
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
                              ? 'bg-sky-500 text-[#060908] font-bold shadow-[0_0_12px_rgba(56,189,248,0.4)] border border-sky-300'
                              : 'tag-tech hover:opacity-80'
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
                  <div className="flex items-center gap-2 text-xs font-mono text-[#FCD34D]">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    <span className="font-semibold uppercase">Techniques (AI, Backend &amp; Infra)</span>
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
                              ? 'bg-amber-400 text-[#060908] font-bold shadow-[0_0_12px_rgba(245,158,11,0.5)] border border-amber-300'
                              : 'tag-technique hover:opacity-80'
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

      <div className="flex items-center justify-between text-xs font-mono px-2 text-[#A0ABA5]">
        <span>PROJECT SHOWCASE ({filteredProjects.length} AVAILABLE)</span>
        <button
          onClick={toggleAllProjects}
          className="text-[#00FF88] hover:underline cursor-pointer flex items-center gap-1"
        >
          <span>{isAllProjectsExpanded ? 'Collapse All Projects' : 'Expand All Projects'}</span>
          {isAllProjectsExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {/* PROJECTS LIST */}
      <div className="space-y-6">
        {filteredProjects.length === 0 ? (
          <div className="glass-panel p-12 rounded-3xl text-center space-y-4">
            <div className="text-[#808C86] font-mono text-sm">// NO MATCHING ARCHITECTURES FOUND</div>
            <p className="text-xs text-[#A0ABA5]">Try clearing or adjusting your tag filters to view projects.</p>
            <button
              onClick={clearFilters}
              className="px-4 py-2 rounded-full bg-[#00FF88] text-[#060908] font-mono text-xs font-bold hover:bg-white transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          filteredProjects.map((project) => {
            const StatusIcon = project.statusIcon
            const isCardExpanded = Boolean(expandedProjects[project.id])
            const isArchExpanded = Boolean(expandedArchitectures[project.id])
            const activeNodeIndex = activeNodeMap[project.id] ?? 0

            const previewIndustry = project.industryTags.slice(0, 2)
            const previewTech = project.techTags.slice(0, 3)
            const previewTechnique = project.techniqueTags.slice(0, 2)

            return (
              <article 
                key={project.id}
                id={`project-card-${project.id}`}
                className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6 border border-white/10 hover:border-white/20 transition-all shadow-xl relative overflow-hidden"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-white/10 pb-5">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 
                        onClick={() => toggleProjectCard(project.id)}
                        className="font-serif italic text-2xl sm:text-3xl text-white font-normal hover:text-[#00FF88] transition-colors cursor-pointer"
                      >
                        {project.name}
                      </h2>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-white/5 border border-white/15 text-[#00FF88]">
                        <StatusIcon size={13} />
                        {project.statusLabel}
                      </span>
                    </div>
                    <p className="font-sans text-sm sm:text-base text-[#A0ABA5] font-medium">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-white/30 text-xs font-mono text-white transition-all"
                      >
                        <GithubIcon size={14} />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.links.demo && project.links.demo !== '#' && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#00FF88] text-[#060908] font-bold text-xs font-mono hover:bg-white transition-all"
                      >
                        <ExternalLink size={14} />
                        <span>Live System</span>
                      </a>
                    )}
                  </div>
                </div>

                {!isCardExpanded ? (
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2 items-center">
                      {previewIndustry.map(tag => (
                        <span key={tag} className="tag-industry px-2.5 py-0.5 rounded-full text-xs font-mono">
                          {tag}
                        </span>
                      ))}
                      {previewTech.map(tag => (
                        <span key={tag} className="tag-tech px-2.5 py-0.5 rounded-full text-xs font-mono">
                          {tag}
                        </span>
                      ))}
                      {previewTechnique.map(tag => (
                        <span key={tag} className="tag-technique px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold">
                          {tag}
                        </span>
                      ))}
                      <span className="text-[11px] font-mono text-[#808C86]">
                        +{project.industryTags.length + project.techTags.length + project.techniqueTags.length - (previewIndustry.length + previewTech.length + previewTechnique.length)} more tags
                      </span>
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-[#A0ABA5] line-clamp-2 leading-relaxed">
                      {project.summary}
                    </p>

                    <button
                      onClick={() => toggleProjectCard(project.id)}
                      className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2 text-[#00FF88]">
                        <Sparkles size={14} />
                        <span>View Full Case Study &amp; System Architecture</span>
                      </span>
                      <div className="flex items-center gap-1 text-[#A0ABA5]">
                        <span>Expand Case Study</span>
                        <ChevronDown size={14} />
                      </div>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-8 animate-fadeIn pt-2">
                    <div className="space-y-2">
                      <div className="text-[11px] font-mono text-[#808C86] uppercase tracking-wider">// CLASSIFIED TAGS MATRIX</div>
                      <div className="flex flex-wrap gap-2">
                        {project.industryTags.map(tag => (
                          <span key={tag} className="tag-industry px-3 py-1 rounded-full text-xs font-mono font-medium">
                            {tag}
                          </span>
                        ))}
                        {project.techTags.map(tag => (
                          <span key={tag} className="tag-tech px-3 py-1 rounded-full text-xs font-mono font-medium">
                            {tag}
                          </span>
                        ))}
                        {project.techniqueTags.map(tag => (
                          <span key={tag} className="tag-technique px-3 py-1 rounded-full text-xs font-mono font-semibold">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xs font-mono text-[#00FF88] uppercase tracking-widest">// SYSTEM OVERVIEW &amp; PROBLEM STATEMENT</h3>
                      <p className="font-sans text-sm sm:text-base text-[#D0D8D4] leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-3 bg-white/[0.02] p-5 rounded-2xl border border-white/5">
                      <h3 className="text-xs font-mono text-white uppercase tracking-widest flex items-center gap-2">
                        <CheckCircle2 size={14} className="text-[#00FF88]" />
                        KEY HIGHLIGHTS &amp; DISTINGUISHING FEATURES
                      </h3>
                      <ul className="space-y-2.5">
                        {project.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#A0ABA5] leading-relaxed">
                            <span className="text-[#00FF88] font-mono mt-0.5">▸</span>
                            <span dangerouslySetInnerHTML={{ __html: highlight }} />
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Recommendation 3: Animated Roll-Up Counter Benchmark Tiles */}
                    {project.metrics && project.metrics.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {project.metrics.map((metric, idx) => (
                          <div key={idx} className="bg-white/5 p-4 rounded-xl border border-white/10 hover:border-[#00FF88]/30 transition-colors">
                            <div className="text-xs font-mono text-[#808C86]">{metric.label}</div>
                            <div className="text-xl font-bold font-mono text-[#00FF88] my-1">
                              <AnimatedMetricValue value={metric.value} />
                            </div>
                            <div className="text-[11px] text-[#A0ABA5]">{metric.detail}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Recommendation 1: Dynamic Interactive Architecture Node Inspector */}
                    {project.architecture && (
                      <div className="border-t border-white/10 pt-6">
                        <div className="border border-white/10 rounded-2xl bg-white/[0.02] overflow-hidden transition-all shadow-md">
                          
                          <button
                            onClick={() => toggleArchitecture(project.id)}
                            className={`w-full flex items-center justify-between p-4 sm:p-5 text-left transition-colors cursor-pointer ${
                              isArchExpanded ? 'bg-white/5 border-b border-white/10' : 'hover:bg-white/5'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <Layers size={18} className="text-[#00FF88]" />
                              <div>
                                <span className="font-mono text-xs text-[#00FF88] font-bold block">// SYSTEM ARCHITECTURE SPECIFICATION</span>
                                <span className="font-sans text-sm text-white font-semibold">{project.architecture.title}</span>
                              </div>
                            </div>
                            <div className="text-xs font-mono text-[#A0ABA5] flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                              <span>{isArchExpanded ? 'Hide Specs' : 'Expand Architecture'}</span>
                              {isArchExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                            </div>
                          </button>

                          {isArchExpanded && (
                            <div className="p-6 space-y-6 bg-[#080D0B] font-mono text-xs animate-fadeIn">
                              <p className="text-sm text-[#A0ABA5] font-sans">
                                {project.architecture.description}
                              </p>

                              {/* Interactive Pipeline Node Stepper Controls */}
                              <div className="space-y-4">
                                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-white/10 pb-2">
                                  <div className="text-xs text-[#00FF88] font-semibold uppercase flex items-center gap-2">
                                    <Play size={12} className="text-[#00FF88]" />
                                    <span>INTERACTIVE PIPELINE STAGE INSPECTOR</span>
                                  </div>
                                  <div className="text-[11px] text-[#A0ABA5]">
                                    Click or hover over steps to inspect data flow
                                  </div>
                                </div>

                                {/* Step Nodes Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                  {project.architecture.nodes.map((node, i) => {
                                    const isActive = activeNodeIndex === i

                                    return (
                                      <div 
                                        key={i}
                                        onClick={() => setActiveNode(project.id, i)}
                                        onMouseEnter={() => setActiveNode(project.id, i)}
                                        className={`p-4 rounded-xl border transition-all cursor-pointer space-y-2 ${
                                          isActive
                                            ? 'bg-[#00FF88]/10 border-[#00FF88]/40 shadow-[0_0_20px_rgba(0,255,136,0.15)] translate-x-0.5'
                                            : 'bg-white/5 border-white/10 hover:border-white/25 hover:bg-white/[0.08]'
                                        }`}
                                      >
                                        <div className="flex items-center justify-between">
                                          <div className="text-[#00FF88] font-bold flex items-center gap-2">
                                            <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                                              isActive ? 'bg-[#00FF88] text-[#060908] font-extrabold' : 'bg-[#00FF88]/20 text-[#00FF88]'
                                            }`}>
                                              Step {i + 1}
                                            </span>
                                            <span className="text-white text-sm">{node.title}</span>
                                          </div>
                                          {isActive && (
                                            <span className="px-2 py-0.5 rounded-full bg-[#00FF88] text-[#060908] font-extrabold text-[9px] uppercase tracking-widest animate-pulse">
                                              ACTIVE STAGE
                                            </span>
                                          )}
                                        </div>
                                        <div className={`text-[11px] leading-relaxed font-sans ${isActive ? 'text-white' : 'text-[#A0ABA5]'}`}>
                                          {node.text}
                                        </div>
                                      </div>
                                    )
                                  })}
                                </div>
                              </div>

                              {project.tradeoffs && (
                                <div className="pt-4 border-t border-white/10 text-[#A0ABA5] font-sans text-xs">
                                  <span className="text-[#00FF88] font-mono font-bold block mb-1">// ENGINEERING TRADE-OFFS &amp; RATIONALE</span>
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
                        className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-[#A0ABA5] hover:text-white transition-colors cursor-pointer"
                      >
                        <span>Collapse Case Study</span>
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
