import type { Metadata } from 'next'
import { SendForm } from '@/components/portal/send-form'

export const metadata: Metadata = {
  title: "Send this week's content | Cytron",
  robots: { index: false, follow: false },
}

export default function SendPage() {
  return <SendForm />
}
