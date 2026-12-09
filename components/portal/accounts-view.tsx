'use client'

import Link from 'next/link'
import { cardClass, eyebrowClass, mutedClass, secondaryBtn } from './styles'

const ACCOUNTS = [
  { name: 'TikTok', detail: 'Short videos' },
  { name: 'Instagram', detail: 'Feed, stories, and reels' },
  { name: 'Facebook', detail: 'Page posts' },
]

export function AccountsView() {
  return (
    <div className="space-y-6">
      <div>
        <p className={eyebrowClass}>Accounts</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Connected accounts</h1>
        <p className={`mt-2 max-w-2xl ${mutedClass}`}>
          Cytron posts only to accounts you have connected. Connecting from this portal is not available yet.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {ACCOUNTS.map(account => (
          <article key={account.name} className={cardClass}>
            <p className="text-lg font-semibold">{account.name}</p>
            <p className={`mt-1 ${mutedClass}`}>{account.detail}</p>
            <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-[#5c6178]">Not connected</p>
            <button type="button" className={`${secondaryBtn} mt-4 w-full`} disabled>
              Coming soon
            </button>
          </article>
        ))}
      </div>
      <p className={mutedClass}>
        Need this turned on sooner? <Link href="/contact" className="font-semibold text-[#3f37a2]">Contact Cytron</Link>
      </p>
    </div>
  )
}
