import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { isProtectedAppPath } from './protected-routes'
import { RETIRED_APP_PREFIXES, isRetiredAppPath } from './retired-routes'

describe('retired field-service routes', () => {
  it('still require a signed-in user, then leave the portal navigation', () => {
    for (const prefix of RETIRED_APP_PREFIXES) {
      expect(isProtectedAppPath(prefix), prefix).toBe(true)
      expect(isRetiredAppPath(prefix)).toBe(true)
      expect(isRetiredAppPath(prefix + '/nested')).toBe(true)
    }
    expect(isRetiredAppPath('/dashboard')).toBe(false)
    expect(isRetiredAppPath('/admin/submissions')).toBe(false)
    expect(isRetiredAppPath('/billing')).toBe(false)
    expect(isRetiredAppPath('/warehouse/pick')).toBe(true)
  })

  it('is redirected from middleware after the session check', () => {
    const src = readFileSync(path.resolve(__dirname, '../../middleware.ts'), 'utf8')
    expect(src).toContain('isRetiredAppPath')
    const redirectAt = src.indexOf('isRetiredAppPath(pathname)')
    const sessionAt = src.indexOf('supabase.auth.getUser()')
    expect(sessionAt).toBeGreaterThan(0)
    expect(redirectAt).toBeGreaterThan(sessionAt)
  })
})
