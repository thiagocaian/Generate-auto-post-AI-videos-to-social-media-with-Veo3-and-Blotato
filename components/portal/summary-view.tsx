'use client'

import { SAMPLE_MONTH } from '@/lib/portal/samples'
import { Rise } from './rise'
import { glassCard, glassExample, glassEyebrow, glassMuted } from './styles'

export function SummaryView() {
  return (
    <div className="space-y-6">
      <Rise>
        <p className={glassEyebrow}>Month</p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <h1 className="portal-title">Monthly summary</h1>
          <span className={glassExample}>Example</span>
        </div>
        <p className={`mt-2 max-w-2xl ${glassMuted}`}>
          Example figures for {SAMPLE_MONTH.label}. These are not your results. Live totals will replace them.
        </p>
      </Rise>
      <section className="grid gap-3 sm:grid-cols-2">
        <Rise delay={0.08} className="h-full">
          <article className={`${glassCard} h-full`}>
            <div className="flex items-center gap-2.5">
              <span className="portal-dot portal-dot-scheduled" aria-hidden="true" />
              <p className="portal-label">Posts published</p>
            </div>
            <p className="portal-stat">{SAMPLE_MONTH.postsPublished}</p>
            <p className={`mt-1 ${glassMuted}`}>Example count</p>
          </article>
        </Rise>
        <Rise delay={0.14} className="h-full">
          <article className={`${glassCard} h-full`}>
            <div className="flex items-center gap-2.5">
              <span className="portal-dot portal-dot-scheduled" aria-hidden="true" />
              <p className="portal-label">Views</p>
            </div>
            <p className="portal-stat">{SAMPLE_MONTH.views.toLocaleString('en-AU')}</p>
            <p className={`mt-1 ${glassMuted}`}>Example total</p>
          </article>
        </Rise>
      </section>
      <Rise delay={0.2}>
        <section className={glassCard}>
          <h2 className="portal-section">Example posts</h2>
          <ul className="mt-4 space-y-3">
            {SAMPLE_MONTH.posts.map(post => (
              <li key={post.title} className="portal-row">
                <span>
                  <span className="portal-row-title">{post.title}</span>
                  <span className={`mt-1 block ${glassMuted}`}>{post.platforms}</span>
                </span>
                <span className="text-sm font-semibold text-white">{post.views.toLocaleString('en-AU')} views</span>
              </li>
            ))}
          </ul>
        </section>
      </Rise>
    </div>
  )
}
