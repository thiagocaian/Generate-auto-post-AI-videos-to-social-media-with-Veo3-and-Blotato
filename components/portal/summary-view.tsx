'use client'

import { SAMPLE_MONTH } from '@/lib/portal/samples'
import { cardClass, examplePill, eyebrowClass, mutedClass } from './styles'

export function SummaryView() {
  return (
    <div className="space-y-6">
      <div>
        <p className={eyebrowClass}>Month</p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <h1 className="text-3xl font-semibold tracking-tight">Monthly summary</h1>
          <span className={examplePill}>Example</span>
        </div>
        <p className={`mt-2 max-w-2xl ${mutedClass}`}>
          Example figures for {SAMPLE_MONTH.label}. These are not your results. Live totals will replace them.
        </p>
      </div>
      <section className="grid gap-3 sm:grid-cols-2">
        <article className={cardClass}>
          <p className={eyebrowClass}>Posts published</p>
          <p className="mt-3 text-3xl font-semibold">{SAMPLE_MONTH.postsPublished}</p>
          <p className={`mt-1 ${mutedClass}`}>Example count</p>
        </article>
        <article className={cardClass}>
          <p className={eyebrowClass}>Views</p>
          <p className="mt-3 text-3xl font-semibold">{SAMPLE_MONTH.views.toLocaleString('en-AU')}</p>
          <p className={`mt-1 ${mutedClass}`}>Example total</p>
        </article>
      </section>
      <section className={cardClass}>
        <h2 className="text-sm font-semibold uppercase tracking-wider">Example posts</h2>
        <ul className="mt-4 divide-y divide-[#e7e6f0]">
          {SAMPLE_MONTH.posts.map(post => (
            <li key={post.title} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
              <span>
                <span className="font-semibold">{post.title}</span>
                <span className="mt-1 block text-[#5c6178]">{post.platforms}</span>
              </span>
              <span className="font-semibold">{post.views.toLocaleString('en-AU')} views</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
