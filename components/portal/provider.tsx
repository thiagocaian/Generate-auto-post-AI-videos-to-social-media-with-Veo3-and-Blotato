'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { CytronLogo } from '@/components/site'
import type { PortalHome } from '@/lib/portal/types'
import { eyebrowClass, pageClass } from './styles'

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

const NAV = [
  { href: '/dashboard', label: 'This week' },
  { href: '/dashboard/send', label: 'Send content' },
  { href: '/dashboard/posts', label: 'Posts' },
  { href: '/dashboard/accounts', label: 'Accounts' },
  { href: '/dashboard/summary', label: 'Summary' },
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
      <div className={pageClass}>
        <header className="border-b border-[#e7e6f0] bg-white/90">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
            <Link href="/dashboard" className="flex items-center gap-2.5">
              <CytronLogo size={32} />
              <span className="text-sm font-semibold tracking-wide">Cytron</span>
            </Link>
            <div className="flex items-center gap-3">
              <p className="hidden max-w-[220px] truncate text-sm text-[#5c6178] sm:block">{name}</p>
              <button type="button" onClick={() => void signOut()} className="text-sm font-semibold text-[#3f37a2]">
                Sign out
              </button>
            </div>
          </div>
        </header>
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-6 md:grid-cols-[200px_minmax(0,1fr)] md:py-8">
          <nav className="flex gap-2 overflow-x-auto md:flex-col md:overflow-visible" aria-label="Portal">
            {NAV.map(item => {
              const active = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold ${active ? 'bg-white text-[#0f1222] shadow-sm' : 'text-[#5c6178] hover:bg-white/70'}`}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              )
            })}
            {home?.isAdmin && (
              <Link href="/admin/submissions" className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold text-[#3f37a2] hover:bg-white/70">
                All clients
              </Link>
            )}
          </nav>
          <div className="min-w-0">
            {home?.setupRequired && (
              <p className={`${eyebrowClass} mb-4 rounded-xl border border-[#e7e6f0] bg-white px-4 py-3 normal-case tracking-normal text-[#5c6178]`}>
                Sending files is not available yet. You can look through the portal, and Cytron will open it once your workspace is ready.{' '}
                <Link href="/contact" className="font-semibold text-[#3f37a2]">Contact Cytron</Link>
              </p>
            )}
            {children}
          </div>
        </div>
      </div>
    </PortalContext.Provider>
  )
}
