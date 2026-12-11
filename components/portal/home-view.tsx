'use client'

import Link from 'next/link'
import { platformLabel, postStatusLabel, submissionStatusLabel } from '@/lib/portal/labels'
import { usePortal } from './provider'
import { cardClass, examplePill, eyebrowClass, mutedClass, primaryBtn } from './styles'

export function HomeView() {
  const { home, loading, error } = usePortal()
  if (loading) return <p className={mutedClass}>Loading your week…</p>
  if (error || !home) return <p className={mutedClass}>{error || 'Could not load your week.'}</p>

  const livePosts = home.usingExamples ? [] : home.posts
  const inReview = livePosts.filter(post => post.status === 'draft' || post.status === 'changes_requested').length
  const published = livePosts.filter(post => post.status === 'published').length
  const upcoming = home.posts.filter(post => post.status !== 'published')
  const material = home.setupRequired ? 'Not available yet' : home.submission ? 'Yes' : 'Not yet'

  return (
    <div className="space-y-6">
      <div>
        <p className={eyebrowClass}>Weekly social</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#0f1222]">{home.weekLabel}</h1>
        <p className={`mt-2 max-w-2xl ${mutedClass}`}>
          Send photos, video, and a short note. Cytron keeps your TikTok, Instagram, and Facebook active, and you approve posts before they go out.
        </p>
      </div>

      <section className="grid gap-3 sm:grid-cols-3" aria-label="This week">
        <StatusCard label="Material received" value={material} detail={home.submission ? submissionStatusLabel(home.submission.status) : 'Nothing sent for this week'} />
        <StatusCard label="Posts in review" value={String(inReview)} detail={home.usingExamples ? 'No live drafts yet' : `${inReview === 1 ? '1 draft' : `${inReview} drafts`} waiting on you`} />
        <StatusCard label="Published" value={String(published)} detail={published === 0 ? 'None published from this portal yet' : 'Marked published'} />
      </section>

      <section className={cardClass}>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0f1222]">Quick actions</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/dashboard/send" className={primaryBtn}>Send this week&apos;s content</Link>
          <Link href="/dashboard/posts" className="inline-flex min-h-11 items-center rounded-lg bg-[#eeedf7] px-5 py-2.5 text-sm font-semibold text-[#0f1222]">Review posts</Link>
          <Link href="/dashboard/accounts" className="inline-flex min-h-11 items-center rounded-lg bg-[#eeedf7] px-5 py-2.5 text-sm font-semibold text-[#0f1222]">Connected accounts</Link>
        </div>
      </section>

      <section className={cardClass}>
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0f1222]">
            {home.usingExamples ? 'Example upcoming posts' : 'Upcoming posts'}
          </h2>
          {home.usingExamples && <span className={examplePill}>Example</span>}
        </div>
        {home.usingExamples && (
          <p className={`mt-2 ${mutedClass}`}>These drafts are examples so you can see the portal. They are not your posts, and approving them does not publish anything.</p>
        )}
        <ul className="mt-4 space-y-3">
          {upcoming.length === 0 && <li className={mutedClass}>Nothing is queued.</li>}
          {upcoming.map(post => (
            <li key={post.id} className="flex flex-wrap items-start justify-between gap-3 rounded-lg bg-[#f6f5ff] px-3 py-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#0f1222]">{post.previewLabel}</p>
                <p className={`mt-1 ${mutedClass}`}>{post.caption}</p>
                <p className="mt-1 text-xs font-semibold text-[#3f37a2]">
                  {post.platforms.map(platformLabel).join(' · ')} · {postStatusLabel(post.status)}
                </p>
              </div>
              <Link href="/dashboard/posts" className="text-sm font-semibold text-[#3f37a2]">Open</Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function StatusCard({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <article className={cardClass}>
      <p className={eyebrowClass}>{label}</p>
      <p className="mt-3 text-2xl font-semibold tracking-tight">{value}</p>
      <p className={`mt-1 ${mutedClass}`}>{detail}</p>
    </article>
  )
}
