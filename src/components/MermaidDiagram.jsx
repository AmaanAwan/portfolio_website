import { useEffect, useRef, useState } from 'react'
import mermaid from 'mermaid'
import { Copy, Check, AlertTriangle, Code, RefreshCw } from 'lucide-react'

// Configure mermaid default settings for clean rendering
mermaid.initialize({
  startOnLoad: false,
  theme: 'neutral',
  securityLevel: 'loose',
  fontFamily: 'Plus Jakarta Sans, Inter, sans-serif',
  flowchart: {
    htmlLabels: true,
    curve: 'basis',
    nodeSpacing: 50,
    rankSpacing: 50,
    padding: 20,
  },
  themeVariables: {
    fontFamily: 'Plus Jakarta Sans, Inter, sans-serif',
    fontSize: '12px',
    primaryColor: '#FFFFFF',
    primaryTextColor: '#0F172A',
    primaryBorderColor: '#94A3B8',
    lineColor: '#475569',
    secondaryColor: '#F8FAFC',
    tertiaryColor: '#F1F5F9',
    edgeLabelBackground: '#F1F5F9',
    nodeBorder: '#94A3B8',
    clusterBkg: '#F8FAFC',
    clusterBorder: '#CBD5E1',
    defaultLinkColor: '#475569',
    titleColor: '#0F172A',
    textColor: '#0F172A',
  },
})

export default function MermaidDiagram({ chart, id = 'mermaid-diagram' }) {
  const containerRef = useRef(null)
  const [svgContent, setSvgContent] = useState('')
  const [error, setError] = useState(null)
  const [copied, setCopied] = useState(false)
  const [showCode, setShowCode] = useState(false)

  useEffect(() => {
    let isMounted = true
    const uniqueId = `${id}-${Math.random().toString(36).substring(2, 9)}`

    const renderChart = async () => {
      if (!chart || !chart.trim()) {
        if (isMounted) setSvgContent('')
        return
      }

      try {
        setError(null)
        // Clean chart code if needed
        const cleanChart = chart.trim()
        const { svg } = await mermaid.render(uniqueId, cleanChart)
        if (isMounted) {
          setSvgContent(svg)
        }
      } catch (err) {
        console.error('Mermaid render error:', err)
        if (isMounted) {
          setError(err.message || 'Failed to render Mermaid diagram')
          setSvgContent('')
        }
      }
    }

    renderChart()

    return () => {
      isMounted = false
    }
  }, [chart, id])

  const copyCode = () => {
    navigator.clipboard.writeText(chart)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white/80 backdrop-blur-sm p-4 sm:p-6 space-y-4 shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3 text-xs font-mono">
        <span className="text-slate-500 font-semibold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          ARCHITECTURE MERMAID DIAGRAM
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowCode(!showCode)}
            className="flex items-center gap-1 px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors cursor-pointer text-xs font-sans font-medium"
          >
            <Code size={13} />
            <span>{showCode ? 'Hide Code' : 'View Code'}</span>
          </button>

          <button
            type="button"
            onClick={copyCode}
            className="flex items-center gap-1 px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors cursor-pointer text-xs font-sans font-medium"
          >
            {copied ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
            <span>{copied ? 'Copied!' : 'Copy Code'}</span>
          </button>
        </div>
      </div>

      {showCode && (
        <pre className="p-4 rounded-xl bg-slate-900 text-emerald-400 font-mono text-xs overflow-x-auto border border-slate-800 leading-relaxed">
          {chart}
        </pre>
      )}

      {error ? (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 font-mono text-xs flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block mb-1">
                {/dynamically imported module|module script/i.test(error)
                  ? 'Diagram Bundle Out of Date'
                  : 'Mermaid Syntax Error'}
              </span>
              <span className="opacity-90">
                {/dynamically imported module|module script/i.test(error)
                  ? 'A newer version of the site was deployed while this tab was open. Reload to load the latest diagram bundle.'
                  : error}
              </span>
            </div>
          </div>
          {/dynamically imported module|module script/i.test(error) && (
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-sans font-semibold text-xs flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
            >
              <RefreshCw size={12} />
              <span>Reload</span>
            </button>
          )}
        </div>
      ) : svgContent ? (
        <div
          ref={containerRef}
          className="mermaid-svg-container overflow-x-auto py-4 flex justify-center items-center [&_svg]:max-w-full [&_svg]:h-auto"
          dangerouslySetInnerHTML={{ __html: svgContent }}
        />
      ) : (
        <div className="py-8 text-center text-xs font-mono text-slate-400">
          Rendering Architecture Diagram...
        </div>
      )}
    </div>
  )
}
