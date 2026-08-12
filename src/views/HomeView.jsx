import { useState, useEffect } from 'react'
import { FolderGit2, ArrowRight, Terminal, Sparkles, ExternalLink } from 'lucide-react'
import { LinkedinIcon, MailIcon, GithubIcon, InstagramIcon } from '../components/SocialIcons.jsx'

const PERSONAS = [
  'Full-Stack AI & Machine Learning Engineer',
  'Multi-Agent & RAG Systems Architect',
  'Live SaaS Developer (CreatorsFlow)',
  'Venture Builder at Agile & Metric',
]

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

function TypewriterRotator() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [charIndex, setCharIndex] = useState(0)

  useEffect(() => {
    const currentPhrase = PERSONAS[currentIndex]
    let timeout

    if (!isDeleting && charIndex < currentPhrase.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentPhrase.slice(0, charIndex + 1))
        setCharIndex(charIndex + 1)
      }, 50)
    } else if (!isDeleting && charIndex === currentPhrase.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true)
      }, 2000)
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentPhrase.slice(0, charIndex - 1))
        setCharIndex(charIndex - 1)
      }, 25)
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false)
      setCurrentIndex((prev) => (prev + 1) % PERSONAS.length)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, currentIndex])

  return (
    <div className="font-mono text-sm sm:text-base text-[#047857] flex items-center justify-center gap-2 my-5 py-2 px-4 rounded-full bg-emerald-50 border border-emerald-200 max-w-fit mx-auto shadow-sm">
      <span className="text-emerald-500">$</span>
      <span className="font-semibold">{displayText}</span>
      <span className="cursor-blink text-[#10B981] font-bold">█</span>
    </div>
  )
}

export default function HomeView({ onNavigate }) {
  const socialLinks = [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/amaan-ai/', icon: LinkedinIcon, label: 'linkedin.com/in/amaan-ai' },
    { name: 'Email', url: 'mailto:amaanawan25@gmail.com', icon: MailIcon, label: 'amaanawan25@gmail.com' },
    { name: 'GitHub', url: 'https://github.com/AmaanAwan', icon: GithubIcon, label: 'github.com/AmaanAwan' },
    { name: 'Instagram', url: 'https://www.instagram.com/builtby.amaan', icon: InstagramIcon, label: '@builtby.amaan' },
  ]

  return (
    <div className="view-enter min-h-[85vh] flex flex-col justify-center items-center py-10 px-4 sm:px-6">

      <div className="w-full max-w-4xl mx-auto text-center space-y-8">

        {/* Status Pill Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-mono text-emerald-800 shadow-sm hover:border-emerald-300 transition-colors">
          <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-ping" />
          <span className="w-2 h-2 rounded-full bg-[#10B981] -ml-5" />
          <span className="font-semibold">Building High-Impact AI Infrastructure &amp; Products</span>
        </div>

        {/* Display Main Headline */}
        <div className="space-y-4">
          <h1 className="font-serif italic text-4xl sm:text-6xl md:text-7xl tracking-tight text-slate-900 font-normal leading-[1.08] max-w-3xl mx-auto">
            Muhammad Amaan
          </h1>
          <p className="font-sans text-lg sm:text-2xl text-slate-600 max-w-2xl mx-auto font-medium leading-relaxed">
            Building autonomous multi-agent systems, deep retrieval pipelines, and live full-stack SaaS.
          </p>
        </div>

        {/* Dynamic Typewriter */}
        <TypewriterRotator />

        {/* High-Signal Thesis Statement */}
        <div className="glass-panel-light p-6 sm:p-8 rounded-3xl text-left relative overflow-hidden border border-slate-200 shadow-sm bg-white">
          <div className="absolute top-0 right-0 p-4 text-emerald-500/20 pointer-events-none">
            <Sparkles size={40} />
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#047857] mb-2 uppercase tracking-widest font-bold">
            <span className="w-2 h-2 rounded-full bg-[#10B981]" />
            // TECHNICAL THESIS &amp; PRODUCTION EXECUTION
          </div>
          <p className="font-sans text-sm sm:text-base leading-relaxed text-slate-700">
            I don&apos;t build generic LLM wrappers. I architect production-grade machine learning pipelines, custom bi-encoders, and resilient microservices. My work spans fine-tuning SPECTER2 to <strong className="text-slate-900 font-bold">0.9700 Accuracy@1</strong>, engineering <strong className="text-slate-900 font-bold">CreatorsFlow</strong> (live multi-platform SaaS with proactive OAuth token locking), and building <strong className="text-slate-900 font-bold">Google ADK Policy Red-Teaming</strong> agents with legal debate loops and <strong className="text-slate-900 font-bold">99.27% token reduction</strong>.
          </p>
        </div>

        {/* Social Links Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {socialLinks.map((link) => {
            const Icon = link.icon
            return (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-mono text-slate-700 hover:text-emerald-700 hover:border-emerald-300 hover:bg-emerald-50/50 transition-all shadow-sm group"
              >
                <Icon size={14} className="text-slate-500 group-hover:text-emerald-600 transition-colors" />
                <span>{link.label}</span>
                <ExternalLink size={12} className="opacity-40 group-hover:opacity-100 transition-opacity" />
              </a>
            )
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            id="home-cta-projects"
            onClick={() => onNavigate('projects')}
            className="btn-shimmer-light flex items-center gap-2.5 bg-slate-900 text-white px-7 py-3.5 rounded-full font-sans font-semibold text-sm sm:text-base hover:bg-[#10B981] transition-all duration-200 shadow-md cursor-pointer group"
          >
            <FolderGit2 size={18} className="group-hover:scale-110 transition-transform" />
            <span>View Architecture Diagrams &amp; Projects</span>
            <ArrowRight size={16} />
          </button>

          <button
            id="home-cta-terminal"
            onClick={() => onNavigate('terminal')}
            className="flex items-center gap-2.5 bg-white text-slate-800 border border-slate-300 px-7 py-3.5 rounded-full font-sans font-medium text-sm sm:text-base hover:border-slate-400 hover:bg-slate-50 transition-all duration-200 cursor-pointer shadow-sm"
          >
            <Terminal size={18} className="text-[#10B981]" />
            <span>Launch Recruiter AI Terminal</span>
          </button>
        </div>

        {/* Interactive Metrics Roll-Up Counters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 max-w-4xl mx-auto">
          <div className="glass-panel-light p-5 rounded-2xl text-center border border-slate-200 bg-white">
            <div className="text-2xl sm:text-3xl font-bold text-slate-900 font-mono mb-1">
              <CountUpNumber targetValue={0.9700} decimals={4} />
            </div>
            <div className="text-xs text-slate-600 font-sans font-medium">SPECTER2 Fine-Tuning Accuracy@1</div>
          </div>
          <div className="glass-panel-light p-5 rounded-2xl text-center border border-slate-200 bg-white">
            <div className="text-2xl sm:text-3xl font-bold text-[#047857] font-mono mb-1">
              <CountUpNumber targetValue={99.27} decimals={2} suffix="%" />
            </div>
            <div className="text-xs text-slate-600 font-sans font-medium">Google ADK Context Compression</div>
          </div>
          <div className="glass-panel-light p-5 rounded-2xl text-center border border-slate-200 bg-white">
            <div className="text-2xl sm:text-3xl font-bold text-slate-900 font-mono mb-1">
              <CountUpNumber targetValue={99.65} decimals={2} suffix="%" />
            </div>
            <div className="text-xs text-slate-600 font-sans font-medium">NSL-KDD Deep Intrusion Classification</div>
          </div>
        </div>

      </div>

    </div>
  )
}
