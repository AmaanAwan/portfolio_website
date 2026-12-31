import { useState } from 'react'
import { Sparkles, Terminal, FolderGit2, Briefcase, GraduationCap, Home } from 'lucide-react'
import { LinkedinIcon, MailIcon, GithubIcon, InstagramIcon } from './components/SocialIcons.jsx'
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
    { id: 'terminal', label: 'Recruiter Agent', icon: Terminal },
  ]

  const socialLinks = [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/amaan-ai/', icon: LinkedinIcon, color: 'hover:text-[#0A66C2]' },
    { name: 'Email', url: 'mailto:amaanawan25@gmail.com', icon: MailIcon, color: 'hover:text-[#EA4335]' },
    { name: 'GitHub', url: 'https://github.com/AmaanAwan', icon: GithubIcon, color: 'hover:text-[#181717]' },
    { name: 'Instagram', url: 'https://www.instagram.com/builtby.amaan', icon: InstagramIcon, color: 'hover:text-[#E4405F]' },
  ]

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] relative overflow-hidden font-sans selection:bg-[#10B981] selection:text-white">

      {/* Subtle Minimal Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0 radial-wave-bg-light" />

      {/* Sticky Top Floating Glass Nav Pill */}
      <header className="sticky top-4 z-50 flex justify-center px-4 w-full">
        <nav className="glass-pill-nav-light px-2 py-1.5 rounded-full inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-medium tracking-wide w-fit max-w-full">
          
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-none py-0.5">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = currentView === item.id || (item.id === 'projects' && currentView === 'architectures')
              return (
                <button
                  key={item.id}
                  id={`nav-${item.id}`}
                  onClick={() => navigate(item.id)}
                  className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-xs font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                  }`}
                >
                  <Icon size={14} className={isActive ? 'text-emerald-400' : 'opacity-65'} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                      isActive ? 'bg-amber-400 text-slate-950' : 'bg-amber-100 text-amber-800 border border-amber-300'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          {/* Nav Quick Social Links */}
          <div className="hidden md:flex items-center gap-1 pl-2 ml-0.5 border-l border-slate-200/80">
            {socialLinks.map((link) => {
              const Icon = link.icon
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  title={link.name}
                  className={`p-1.5 rounded-full text-slate-400 hover:bg-slate-100 transition-colors ${link.color}`}
                >
                  <Icon size={15} />
                </a>
              )
            })}
          </div>

        </nav>
      </header>

      {/* Main View Renderer */}
      <main className="relative z-10">
        {renderView()}
      </main>

      {/* Minimal Footer */}
      <footer className="relative z-10 border-t border-slate-200/70 py-8 px-6 text-center text-xs font-mono text-slate-500 bg-white/70 backdrop-blur-md mt-16">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#10B981]" />
            <span className="font-semibold text-slate-700">MUHAMMAD AMAAN — AI &amp; ML SYSTEMS ENGINEER</span>
          </div>

          <div className="flex items-center gap-4 text-slate-600">
            {socialLinks.map((link) => {
              const Icon = link.icon
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex items-center gap-1 hover:underline transition-colors ${link.color}`}
                >
                  <Icon size={14} />
                  <span>{link.name}</span>
                </a>
              )
            })}
            <span>•</span>
            <button
              onClick={() => navigate('terminal')}
              className="text-[#10B981] hover:underline cursor-pointer flex items-center gap-1 font-bold"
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
