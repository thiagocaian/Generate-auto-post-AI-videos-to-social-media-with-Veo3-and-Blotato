import type { Metadata } from 'next'
import { PortalProvider } from '@/components/portal/provider'

export const metadata: Metadata = {
  title: 'Your week | Cytron',
  robots: { index: false, follow: false },
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <PortalProvider>{children}</PortalProvider>
}
