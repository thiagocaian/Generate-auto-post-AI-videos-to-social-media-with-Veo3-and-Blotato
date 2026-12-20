import type { Metadata } from 'next'
import { PostsView } from '@/components/portal/posts-view'

export const metadata: Metadata = {
  title: 'Posts for approval | Cytron',
  robots: { index: false, follow: false },
}

export default function PostsPage() {
  return <PostsView />
}
