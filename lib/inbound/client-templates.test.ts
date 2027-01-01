import { describe, expect, it } from 'vitest'
import { CLIENT_TEMPLATES, buildClientTemplate, countBlanks, toPlainText } from './client-templates'

const lead = { name: 'Ana Silva', businessName: 'Surf Shop', website: 'https://surf.example/', responseProcess: '[Website security check] Please look at checkout' }
const today = '27 December 2026'

describe('client templates', () => {
  it('fills in the request details and leaves no broken values', () => {
    for (const { id } of CLIENT_TEMPLATES) {
      const text = buildClientTemplate(id, lead, today)
      expect(text).toContain('https://surf.example/')
      expect(text).not.toMatch(/undefined|null/)
      expect(countBlanks(text)).toBeGreaterThan(0)
    }
    expect(buildClientTemplate('reply', lead, today)).toContain('Hi Ana,')
    expect(buildClientTemplate('report', lead, today)).toContain(`Report date: ${today}`)
  })

  it('asks for a missing website instead of inventing one', () => {
    for (const { id } of CLIENT_TEMPLATES) {
      expect(buildClientTemplate(id, { ...lead, website: null }, today)).toContain('[website address]')
    }
  })

  it('answers automation requests without security wording', () => {
    const text = buildClientTemplate('reply', { ...lead, responseProcess: '[Free Automation Assessment] invoices' }, today)
    expect(text).toContain('Free Automation Assessment')
    expect(text).not.toMatch(/security check/i)
  })

  it('keeps the public promises and never offers a mailbox that is not confirmed', () => {
    const doc = buildClientTemplate('authorisation', lead, today)
    expect(doc).toMatch(/not a penetration test/)
    expect(doc).toMatch(/Guess passwords or try to log in/)
    for (const { id } of CLIENT_TEMPLATES) expect(buildClientTemplate(id, lead, today)).not.toContain('@')
  })

  it('counts blanks and removes heading marks', () => {
    expect(countBlanks('a [one] b [two]\n[x')).toBe(2)
    expect(toPlainText('# Title\n## Part\n- item # 1')).toBe('Title\nPart\n- item # 1')
  })
})
