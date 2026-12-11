'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { BarChart3, CalendarDays, Images, Link2, Upload, Users, type LucideIcon } from 'lucide-react'
import { CytronLogo } from '@/components/site'
import type { PortalHome } from '@/lib/portal/types'
import './portal-glass.css'

type PortalContextValue = {
  home: PortalHome | null
  loading: boolean
  error: string | null
  reload: () => Promise<void>
}

const PortalContext = createContext<PortalContextValue | null>(null)

export function usePortal() {
  const value = useContext(PortalContext)
  if (!value) throw new Error('usePortal must be used inside the portal')
  return value
}

const NAV: { href: string; label: string; icon: LucideIcon }[] = [
  { href: '/dashboard', label: 'This week', icon: CalendarDays },
  { href: '/dashboard/send', label: 'Send content', icon: Upload },
  { href: '/dashboard/posts', label: 'Posts', icon: Images },
  { href: '/dashboard/accounts', label: 'Accounts', icon: Link2 },
  { href: '/dashboard/summary', label: 'Summary', icon: BarChart3 },
]

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [home, setHome] = useState<PortalHome | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const reload = useCallback(async () => {
    const response = await fetch('/api/portal', { cache: 'no-store' })
    if (response.status === 401) {
      router.replace('/login')
      return
    }
    const body = await response.json().catch(() => null)
    if (!response.ok) {
      setError(typeof body?.error === 'string' ? body.error : 'Could not load your week.')
      setLoading(false)
      return
    }
    setHome(body as PortalHome)
    setError(null)
    setLoading(false)
  }, [router])

  useEffect(() => {
    void reload()
  }, [reload])

  const value = useMemo(() => ({ home, loading, error, reload }), [home, loading, error, reload])
  const name = home?.companyName || home?.email || 'Your portal'

  async function signOut() {
    const { supabase } = await import('@/lib/supabase')
    await supabase.auth.signOut()
    window.location.href = '/login'
  }

  return (
    <PortalContext.Provider value={value}>
      <div className="portal-shell">
        <div className="portal-backdrop" aria-hidden="true">
          <span className="portal-blob portal-blob-a" />
          <span className="portal-blob portal-blob-b" />
          <span className="portal-blob portal-blob-c" />
        </div>
        <a href="#portal-main" className="portal-skip">Skip to content</a>
        <div className="portal-frame">
          <header className="portal-top portal-glass">
            <Link href="/dashboard" className="portal-brand">
              <CytronLogo size={32} />
              <span>Cytron</span>
            </Link>
            <div className="portal-top-actions">
              <p className="portal-identity">{name}</p>
              <button type="button" onClick={() => void signOut()} className="portal-btn portal-btn-secondary">
                Sign out
              </button>
            </div>
          </header>
          <div className="portal-body">
            <nav className="portal-nav portal-glass" aria-label="Portal">
              {NAV.map(item => {
                const active = pathname === item.href
                const Icon = item.icon
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="portal-nav-link"
                    aria-current={active ? 'page' : undefined}
                    aria-label={item.label}
                  >
                    <Icon size={20} aria-hidden="true" />
                    <span className="portal-tip" aria-hidden="true">{item.label}</span>
                  </Link>
                )
              })}
              {home?.isAdmin && (
                <Link href="/admin/submissions" className="portal-nav-link" aria-label="All clients">
                  <Users size={20} aria-hidden="true" />
                  <span className="portal-tip" aria-hidden="true">All clients</span>
                </Link>
              )}
            </nav>
            <div id="portal-main" className="portal-main">
              {home?.setupRequired && (
                <p className="portal-banner portal-glass">
                  Sending files is not available yet. You can look through the portal, and Cytron will open it once your workspace is ready.{' '}
                  <Link href="/contact" className="portal-inline-link">Contact Cytron</Link>
                </p>
              )}
              {children}
            </div>
          </div>
        </div>
      </div>
    </PortalContext.Provider>
  )
}
