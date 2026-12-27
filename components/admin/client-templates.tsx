'use client'

import { useState } from 'react'
import { CLIENT_TEMPLATES, buildClientTemplate, countBlanks, toPlainText, type TemplateId, type TemplateLead } from '@/lib/inbound/client-templates'

const button = { border: '1px solid rgba(255,255,255,0.15)', color: '#CCC' }

/** Opens a clean page with the document and the browser print dialog (which can save a PDF). */
function printDocument(text: string, title: string) {
  const page = window.open('', '_blank')
  if (!page) return false
  const doc = page.document
  doc.title = title
  const style = doc.createElement('style')
  style.textContent = `body{font:11.5pt/1.55 Arial,sans-serif;color:#111827;max-width:720px;margin:32px auto;padding:0 24px}
.brand{font-weight:700;letter-spacing:.08em;color:#3f37a2;border-bottom:2px solid #3f37a2;padding-bottom:10px}
h1{font-size:20pt;line-height:1.2;margin:22px 0 14px}h2{font-size:13pt;color:#3f37a2;margin:22px 0 6px;break-after:avoid}
p{margin:0 0 4px;min-height:.6em;overflow-wrap:anywhere}p.item{padding-left:18px;text-indent:-12px}@page{margin:16mm}`
  doc.head.append(style)
  const add = (tag: string, value: string, className = '') => {
    const node = doc.createElement(tag)
    node.textContent = value
    if (className) node.className = className
    doc.body.append(node)
  }
  add('div', 'CYTRON', 'brand')
  for (const line of text.split('\n')) {
    if (line.startsWith('## ')) add('h2', line.slice(3))
    else if (line.startsWith('# ')) add('h1', line.slice(2))
    else if (line.startsWith('- ')) add('p', `• ${line.slice(2)}`, 'item')
    else add('p', line)
  }
  page.focus()
  page.print()
  return true
}

export function ClientTemplates({ lead }: { lead: TemplateLead }) {
  const [active, setActive] = useState<TemplateId>('reply')
  const [edits, setEdits] = useState<Partial<Record<TemplateId, string>>>({})
  const [message, setMessage] = useState('')

  const today = new Date().toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' })
  const template = CLIENT_TEMPLATES.find(item => item.id === active)!
  const text = edits[active] ?? buildClientTemplate(active, lead, today)
  const blanks = countBlanks(text)

  async function copy() {
    try {
      await navigator.clipboard.writeText(toPlainText(text))
      setMessage('Copied.')
    } catch {
      setMessage('Could not copy. Select the text and copy it yourself.')
    }
  }

  function print() {
    const opened = printDocument(text, `Cytron ${template.label} - ${lead.businessName}`)
    setMessage(opened ? '' : 'The browser blocked the new window. Allow pop-ups for this site and try again.')
  }

  return (
    <section className="rounded-xl p-4" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
      <h2 className="text-sm font-bold mb-1">Client templates</h2>
      <p className="text-xs mb-3" style={{ color: '#999' }}>Nothing is sent or saved from here. Edits are lost when you leave this page.</p>
      <div className="flex flex-wrap gap-2 mb-3">
        {CLIENT_TEMPLATES.map(item => (
          <button key={item.id} type="button" aria-pressed={item.id === active} onClick={() => { setActive(item.id); setMessage('') }} className="text-sm px-3 py-2 rounded-lg" style={item.id === active ? { background: '#5b46d6', border: '1px solid #5b46d6', color: '#FFF' } : button}>{item.label}</button>
        ))}
      </div>
      <label className="block text-xs" style={{ color: '#999' }}>
        {template.hint}
        <textarea value={text} onChange={event => { const value = event.target.value; setEdits(current => ({ ...current, [active]: value })); setMessage('') }} rows={18} spellCheck lang="en-AU" className="mt-2 w-full rounded-lg px-3 py-2 text-sm leading-relaxed" style={{ background: '#1A1A1A', border: '1px solid rgba(255,255,255,0.1)', color: '#FFF' }} />
      </label>
      <p className="mt-2 text-xs" style={{ color: blanks ? '#FBBF24' : '#86EFAC' }}>{blanks ? `${blanks} ${blanks === 1 ? 'detail' : 'details'} in [square brackets] still to fill in.` : 'No details left to fill in.'}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" onClick={copy} className="text-sm font-bold px-4 py-2 rounded-lg" style={{ background: '#5b46d6', color: '#FFF' }}>Copy</button>
        {active !== 'reply' ? <button type="button" onClick={print} className="text-sm px-4 py-2 rounded-lg" style={button}>Print or save as PDF</button> : null}
        {edits[active] !== undefined ? <button type="button" onClick={() => { setEdits(current => ({ ...current, [active]: undefined })); setMessage('') }} className="text-sm px-4 py-2 rounded-lg" style={button}>Start again</button> : null}
        <span role="status" className="text-xs" style={{ color: '#CCC' }}>{message}</span>
      </div>
    </section>
  )
}
