'use client'

import { useEffect, useState } from 'react'
import PostCard from './PostCard'

export default function Feed({ type = 'trending' }: { type?: 'trending' | 'friends' }) {
  const [posts, setPosts] = useState<any[]>([])

  async function load() {
    const res = await fetch(`/api/feed?type=${type}`)
    const data = await res.json()
    // trending returns { topTags, posts }
    setPosts(Array.isArray(data) ? data : data.posts || [])
  }

  useEffect(() => { load() }, [type])

  return (
    <div className="space-y-4">
      {posts.map(p => <PostCard key={p.id} post={p} />)}
    </div>
  )
}
