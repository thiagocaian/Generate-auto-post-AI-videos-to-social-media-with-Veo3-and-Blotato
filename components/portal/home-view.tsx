'use client'

import Link from 'next/link'
import { platformLabel } from '@/lib/portal/labels'
import { Rise } from './rise'
import { StatusPill, submissionTone, type PortalTone } from './status-pill'
import { glassCard, glassExample, glassEyebrow, glassMuted, glassPrimary, glassSecondary } from './styles'
import { usePortal } from './provider'

export function HomeView() {
  const { home, loading, error } = usePortal()
  if (loading) return <p className={glassMuted}>Loading your week…</p>
  if (error || !home) return <p className={glassMuted}>{error || 'Could not load your week.'}</p>

  const livePosts = home.usingExamples ? [] : home.posts
  const inReview = livePosts.filter(post => post.status === 'draft' || post.status === 'changes_requested').length
  const published = livePosts.filter(post => post.status === 'published').length
  const upcoming = home.posts.filter(post => post.status !== 'published')
  const material = home.setupRequired ? 'Not available yet' : home.submission ? 'Yes' : 'Not yet'
  const materialTone: PortalTone = home.submission ? submissionTone(home.submission.status) : 'pending'

  return (
    <div className="space-y-6">
      <Rise>
        <p className={glassEyebrow}>Weekly social</p>
        <h1 className="portal-title">{home.weekLabel}</h1>
        <p className={`mt-2 max-w-2xl ${glassMuted}`}>
          Send photos, video, and a short note. Cytron keeps your TikTok, Instagram, and Facebook active, and you approve posts before they go out.
        </p>
      </Rise>

      <section className="grid gap-3 sm:grid-cols-3" aria-label="This week">
        <StatusCard delay={0.06} tone={materialTone} label="Material received" value={material} detail={home.submission ? undefined : 'Nothing sent for this week'} pill={home.submission ? <StatusPill status={home.submission.status} kind="submission" /> : null} />
        <StatusCard delay={0.12} tone={inReview > 0 ? 'pending' : 'done'} label="Posts in review" value={String(inReview)} detail={home.usingExamples ? 'No live drafts yet' : `${inReview === 1 ? '1 draft' : `${inReview} drafts`} waiting on you`} />
        <StatusCard delay={0.18} tone={published > 0 ? 'done' : 'pending'} label="Published" value={String(published)} detail={published === 0 ? 'None published from this portal yet' : 'Marked published'} />
      </section>

      <Rise delay={0.24}>
        <section className={glassCard}>
          <h2 className="portal-section">Quick actions</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/dashboard/send" className={glassPrimary}>Send this week&apos;s content</Link>
            <Link href="/dashboard/posts" className={glassSecondary}>Review posts</Link>
            <Link href="/dashboard/accounts" className={glassSecondary}>Connected accounts</Link>
          </div>
        </section>
      </Rise>

      <Rise delay={0.3}>
        <section className={glassCard}>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="portal-section">
              {home.usingExamples ? 'Example upcoming posts' : 'Upcoming posts'}
            </h2>
            {home.usingExamples && <span className={glassExample}>Example</span>}
          </div>
          {home.usingExamples && (
            <p className={`mt-2 ${glassMuted}`}>These drafts are examples so you can see the portal. They are not your posts, and approving them does not publish anything.</p>
          )}
          <ul className="mt-4 space-y-3">
            {upcoming.length === 0 && <li className={glassMuted}>Nothing is queued.</li>}
            {upcoming.map(post => (
              <li key={post.id} className="portal-row">
                <div className="min-w-0">
                  <p className="portal-row-title">{post.previewLabel}</p>
                  <p className={`mt-1 ${glassMuted}`}>{post.caption}</p>
                  <p className="portal-meta">{post.platforms.map(platformLabel).join(' · ')}</p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusPill status={post.status} kind="post" />
                  <Link href="/dashboard/posts" className="portal-text-link">Open</Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </Rise>
    </div>
  )
}

function StatusCard({
  label,
  value,
  detail,
  tone,
  delay,
  pill,
}: {
  label: string
  value: string
  detail?: string
  tone: PortalTone
  delay: number
  pill?: React.ReactNode
}) {
  return (
    <Rise delay={delay} className="h-full">
      <article className={`${glassCard} flex h-full flex-col`}>
        <div className="flex items-center gap-2.5">
          <span className={`portal-dot portal-dot-${tone}`} aria-hidden="true" />
          <p className="portal-label">{label}</p>
        </div>
        <p className="portal-stat">{value}</p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {pill}
          {detail && <p className={glassMuted}>{detail}</p>}
        </div>
      </article>
    </Rise>
  )
}
