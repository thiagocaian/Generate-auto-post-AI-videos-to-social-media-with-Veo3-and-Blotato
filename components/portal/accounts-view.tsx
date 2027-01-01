'use client'

import Link from 'next/link'
import { Rise } from './rise'
import { glassCard, glassEyebrow, glassMuted, glassSecondary } from './styles'

const ACCOUNTS = [
  { name: 'TikTok', detail: 'Short videos' },
  { name: 'Instagram', detail: 'Feed, stories, and reels' },
  { name: 'Facebook', detail: 'Page posts' },
]

export function AccountsView() {
  return (
    <div className="space-y-6">
      <Rise>
        <p className={glassEyebrow}>Accounts</p>
        <h1 className="portal-title">Connected accounts</h1>
        <p className={`mt-2 max-w-2xl ${glassMuted}`}>
          Cytron posts only to accounts you have connected. Connecting from this portal is not available yet.
        </p>
      </Rise>
      <div className="grid gap-4 md:grid-cols-3">
        {ACCOUNTS.map((account, index) => (
          <Rise key={account.name} delay={0.08 + index * 0.06} className="h-full">
            <article className={`${glassCard} flex h-full flex-col`}>
              <p className="text-lg font-semibold text-white">{account.name}</p>
              <p className={`mt-1 ${glassMuted}`}>{account.detail}</p>
              <p className="portal-pill portal-pill-pending mt-4 w-fit">Not connected</p>
              <button type="button" className={`${glassSecondary} mt-4 w-full`} disabled>
                Coming soon
              </button>
            </article>
          </Rise>
        ))}
      </div>
      <p className={glassMuted}>
        Need this turned on sooner? <Link href="/contact" className="portal-inline-link">Contact Cytron</Link>
      </p>
    </div>
  )
}
