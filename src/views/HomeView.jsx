import { useState, useEffect } from 'react'
import { FolderGit2, ArrowRight, Terminal, Sparkles } from 'lucide-react'

const PERSONAS = [
  'The "0 to 1" AI Systems Architect',
  'Full-Stack AI & SaaS Engineer',
  'Applied Machine Learning Strategist',
  'Venture Builder & Product Operator',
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
      }, 55)
    } else if (!isDeleting && charIndex === currentPhrase.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true)
      }, 2200)
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentPhrase.slice(0, charIndex - 1))
        setCharIndex(charIndex - 1)
      }, 30)
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false)
      setCurrentIndex((prev) => (prev + 1) % PERSONAS.length)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, currentIndex])

  return (
    <div className="font-mono text-base sm:text-lg md:text-xl text-[#00FF88] flex items-center justify-center gap-2 my-6 py-2 px-4 rounded-full bg-[#00FF88]/10 border border-[#00FF88]/20 max-w-fit mx-auto shadow-[0_0_20px_rgba(0,255,136,0.1)]">
      <span className="text-[#808C86]">$</span>
      <span className="font-semibold">{displayText}</span>
      <span className="cursor-blink text-[#00FF88] font-bold">█</span>
    </div>
  )
}

export default function HomeView({ onNavigate }) {
  return (
    <div className="view-enter min-h-[85vh] flex flex-col justify-center items-center py-12 px-4 sm:px-6">

      <div className="w-full max-w-5xl mx-auto text-center space-y-8">

        {/* Available Pill Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#E0E6E3] shadow-lg backdrop-blur-md hover:border-[#00FF88]/40 transition-colors">
          <span className="w-2.5 h-2.5 rounded-full bg-[#00FF88] animate-ping" />
          <span className="w-2 h-2 rounded-full bg-[#00FF88] -ml-5" />
          <span>Available for High-Impact Opportunities</span>
        </div>

        {/* Display Serif Main Headline */}
        <div className="space-y-4">
          <h1 className="font-serif italic text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white font-normal leading-[1.08] max-w-4xl mx-auto">
            Welcome to my digital humble abode
          </h1>
          <p className="font-sans text-base sm:text-xl text-[#A0ABA5] max-w-2xl mx-auto leading-relaxed">
            I am <span className="text-white font-semibold">Muhammad Amaan</span> — bridging deep technical AI engineering with product strategy to build autonomous systems that scale.
          </p>
        </div>

        {/* Dynamic Typewriter */}
        <TypewriterRotator />

        {/* High-Signal Thesis Statement */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl max-w-3xl mx-auto text-left relative overflow-hidden border border-white/10">
          <div className="absolute top-0 right-0 p-4 text-[#00FF88]/20 pointer-events-none">
            <Sparkles size={40} />
          </div>
          <p className="font-mono text-xs text-[#00FF88] mb-2 uppercase tracking-widest font-semibold">
            // ENGINEERING THESIS &amp; SCOPE
          </p>
          <p className="font-sans text-sm sm:text-base leading-relaxed text-[#D0D8D4]">
            Bridging the gap between deep technical product engineering (RAG, vector retrieval, serverless agent orchestration) and Go-To-Market strategy. I don&apos;t just write LLM wrapper code — I architect deterministic state machines, custom-tuned bi-encoders, and resilient micro-services to validate and scale high-value business ideas.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            id="home-cta-projects"
            onClick={() => onNavigate('projects')}
            className="btn-shimmer flex items-center gap-2.5 bg-white text-[#060908] px-7 py-3.5 rounded-full font-sans font-semibold text-sm sm:text-base hover:bg-[#00FF88] transition-all duration-200 shadow-[0_0_25px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(0,255,136,0.4)] cursor-pointer group"
          >
            <FolderGit2 size={18} className="group-hover:scale-110 transition-transform" />
            <span>Explore Projects &amp; Filters</span>
            <ArrowRight size={16} />
          </button>

          <button
            id="home-cta-terminal"
            onClick={() => onNavigate('terminal')}
            className="flex items-center gap-2.5 bg-white/5 text-white border border-white/15 px-7 py-3.5 rounded-full font-sans font-medium text-sm sm:text-base hover:bg-white/10 hover:border-white/30 transition-all duration-200 cursor-pointer backdrop-blur-md"
          >
            <Terminal size={18} className="text-[#00FF88]" />
            <span>Launch Recruiter CLI</span>
          </button>
        </div>

        {/* Interactive Metrics Telemetry Grid (Recommendation 3: Animated Roll-Up Counters) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 max-w-4xl mx-auto">
          <div className="glass-panel p-5 rounded-2xl text-center group hover:border-[#00FF88]/30 transition-colors">
            <div className="text-2xl sm:text-3xl font-bold text-white font-mono mb-1">
              <CountUpNumber targetValue={0.9700} decimals={4} />
            </div>
            <div className="text-xs text-[#A0ABA5] font-sans">Accuracy@1 in Vector RAG (SPECTER2 MNRL)</div>
          </div>
          <div className="glass-panel p-5 rounded-2xl text-center group hover:border-[#00FF88]/30 transition-colors">
            <div className="text-2xl sm:text-3xl font-bold text-[#00FF88] font-mono mb-1">
              <CountUpNumber targetValue={100} decimals={0} suffix="%" /> Lock
            </div>
            <div className="text-xs text-[#A0ABA5] font-sans">Zero Async Race Conditions (Asyncio Mutex)</div>
          </div>
          <div className="glass-panel p-5 rounded-2xl text-center group hover:border-[#00FF88]/30 transition-colors">
            <div className="text-2xl sm:text-3xl font-bold text-white font-mono mb-1">
              <CountUpNumber targetValue={99.65} decimals={2} suffix="%" />
            </div>
            <div className="text-xs text-[#A0ABA5] font-sans">NSL-KDD Deep Intrusion Classification</div>
          </div>
        </div>

      </div>

    </div>
  )
}
