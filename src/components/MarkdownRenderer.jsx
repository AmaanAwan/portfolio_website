import { useMemo } from 'react'
import { marked } from 'marked'
import MermaidDiagram from './MermaidDiagram.jsx'

// Configure marked with GitHub Flavored Markdown and line breaks
marked.setOptions({
  gfm: true,
  breaks: true,
})

// Custom renderer to ensure secure links and clean headings
const renderer = new marked.Renderer()
renderer.link = ({ href, title, text }) => {
  const titleAttr = title ? ` title="${title}"` : ''
  return `<a href="${href}" target="_blank" rel="noopener noreferrer"${titleAttr} class="text-emerald-400 hover:text-emerald-300 underline underline-offset-2 transition-colors">${text}</a>`
}

export default function MarkdownRenderer({ content, id = 'md-render', className = '' }) {
  const parts = useMemo(() => {
    if (!content) return []

    // Pattern to detect ```mermaid ... ``` code blocks
    const mermaidRegex = /```mermaid\s*([\s\S]*?)```/g
    const result = []
    let lastIndex = 0
    let match

    while ((match = mermaidRegex.exec(content)) !== null) {
      // Text before mermaid diagram
      if (match.index > lastIndex) {
        const textBefore = content.substring(lastIndex, match.index).trim()
        if (textBefore) {
          result.push({
            type: 'markdown',
            raw: textBefore,
            html: marked.parse(textBefore, { renderer }),
          })
        }
      }

      // Mermaid diagram code
      const chartCode = match[1].trim()
      result.push({
        type: 'mermaid',
        chart: chartCode,
      })

      lastIndex = match.index + match[0].length
    }

    // Remaining text after last mermaid diagram
    if (lastIndex < content.length) {
      const textAfter = content.substring(lastIndex).trim()
      if (textAfter) {
        result.push({
          type: 'markdown',
          raw: textAfter,
          html: marked.parse(textAfter, { renderer }),
        })
      }
    }

    if (result.length === 0 && content.trim()) {
      result.push({
        type: 'markdown',
        raw: content,
        html: marked.parse(content, { renderer }),
      })
    }

    return result
  }, [content])

  if (!content) return null

  return (
    <div className={`space-y-3 ${className}`}>
      {parts.map((part, index) => {
        if (part.type === 'mermaid') {
          return (
            <div key={`${id}-mermaid-${index}`} className="my-3">
              <MermaidDiagram chart={part.chart} id={`${id}-chart-${index}`} />
            </div>
          )
        }

        return (
          <div
            key={`${id}-md-${index}`}
            className="agent-markdown-body font-sans text-sm text-slate-200 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: part.html }}
          />
        )
      })}
    </div>
  )
}
