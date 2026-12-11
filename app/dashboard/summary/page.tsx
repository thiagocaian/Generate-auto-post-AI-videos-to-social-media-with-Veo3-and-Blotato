import type { Metadata } from 'next'
import { SummaryView } from '@/components/portal/summary-view'

export const metadata: Metadata = {
  title: 'Monthly summary | Cytron',
  robots: { index: false, follow: false },
}

export default function SummaryPage() {
  return <SummaryView />
}
