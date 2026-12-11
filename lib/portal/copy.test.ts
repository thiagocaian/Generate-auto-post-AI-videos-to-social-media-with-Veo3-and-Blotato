import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const root = path.resolve(__dirname, '../..')

function filesUnder(dir: string): string[] {
  const abs = path.join(root, dir)
  if (!statSync(abs).isDirectory()) return [dir]
  const out: string[] = []
  for (const entry of readdirSync(abs)) {
    const rel = path.join(dir, entry)
    if (statSync(path.join(root, rel)).isDirectory()) out.push(...filesUnder(rel))
    else if (/\.(tsx|ts)$/.test(entry)) out.push(rel)
  }
  return out
}

const forbidden = [/n8n/i, /blotato/i, /\bveo\d?\b/i, /gemini/i, /openai/i, /anthropic/i, /field commander/i, /\bagents?\b/i]

describe('portal copy', () => {
  it('does not name internal tooling or the old field-service modules', () => {
    const paths = [
      ...filesUnder('components/portal'),
      ...filesUnder('app/dashboard'),
      ...filesUnder('app/admin/submissions'),
      ...filesUnder('app/api/portal'),
      ...filesUnder('app/api/admin/submissions'),
    ]
    for (const rel of paths) {
      const source = readFileSync(path.join(root, rel), 'utf8')
      for (const pattern of forbidden) {
        expect(source, `${rel} matches ${pattern}`).not.toMatch(pattern)
      }
    }
  })
})
