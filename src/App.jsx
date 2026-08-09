import { useState } from 'react'
import { Sparkles, Terminal, FolderGit2, Briefcase, GraduationCap, Home } from 'lucide-react'
import HomeView from './views/HomeView.jsx'
import ArchitecturesView from './views/ArchitecturesView.jsx'
import ExperienceView from './views/ExperienceView.jsx'
import EducationView from './views/EducationView.jsx'
import AgentTerminalView from './views/AgentTerminalView.jsx'

function App() {
  const [currentView, setCurrentView] = useState('home')

  const navigate = (view) => {
    setCurrentView(view)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView onNavigate={navigate} />
      case 'architectures':
      case 'projects':
        return <ArchitecturesView onNavigate={navigate} />
      case 'experience':
        return <ExperienceView onNavigate={navigate} />
      case 'education':
        return <EducationView onNavigate={navigate} />
      case 'terminal':
        return <AgentTerminalView onNavigate={navigate} />
      default:
        return <HomeView onNavigate={navigate} />
    }
  }

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'education', label: 'Edu & Skills', icon: GraduationCap },
    { id: 'terminal', label: 'Terminal', icon: Terminal },
  ]

  return (
    <div className="min-h-screen bg-[#060908] text-[#E0E6E3] relative overflow-hidden font-sans selection:bg-[#00FF88] selection:text-[#060908]">

      {/* Atmospheric Glowing Radial Waves Background */}
      <div className="fixed inset-0 pointer-events-none z-0 concentric-rings radial-wave-bg" />

      {/* Floating Sparkle / Star Accents */}
      <div className="fixed top-24 left-[12%] text-[#00FF88]/40 glowing-star pointer-events-none z-0">
        ✦
      </div>
      <div className="fixed top-40 right-[15%] text-[#00FF88]/30 glowing-star-delayed pointer-events-none z-0">
        ✨
      </div>
      <div className="fixed bottom-32 left-[8%] text-[#14B8A6]/25 glowing-star pointer-events-none z-0">
        ✦
      </div>
      <div className="fixed bottom-20 right-[10%] text-[#00FF88]/35 glowing-star-delayed pointer-events-none z-0">
        ✦
      </div>

      {/* Sticky Top Floating Glass Nav Pill */}
      <header className="sticky top-6 z-50 flex justify-center px-4 w-full">
        <nav className="glass-pill-nav px-3 py-2 rounded-full flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-medium tracking-wide shadow-2xl">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = currentView === item.id || (item.id === 'projects' && currentView === 'architectures')
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => navigate(item.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#00FF88]/15 text-[#00FF88] border border-[#00FF88]/30 shadow-[0_0_15px_rgba(0,255,136,0.2)] font-semibold'
                    : 'text-[#A0ABA5] hover:text-[#E0E6E3] hover:bg-white/5'
                }`}
              >
                <Icon size={14} className={isActive ? 'text-[#00FF88]' : 'opacity-70'} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>
      </header>

      {/* Main View Renderer */}
      <main className="relative z-10">
        {renderView()}
      </main>

      {/* Sleek Dark Footer */}
      <footer className="relative z-10 border-t border-white/10 py-10 px-8 text-center text-xs font-mono text-[#808C86]">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00FF88] animate-pulse" />
            <span>MUHAMMAD AMAAN — ALL SYSTEMS OPERATIONAL</span>
          </div>
          <div className="flex items-center gap-4 text-[#A0ABA5]">
            <span>V2.5.0 DARK ATMOSPHERE</span>
            <span>•</span>
            <button
              onClick={() => navigate('terminal')}
              className="text-[#00FF88] hover:underline cursor-pointer flex items-center gap-1"
            >
              <Sparkles size={12} />
              RECRUITER CLI
            </button>
          </div>
        </div>
      </footer>

    </div>
  )
}

export default App
