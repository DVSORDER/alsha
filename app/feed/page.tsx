'use client'

import CreatePost from '@/components/CreatePost'
import Feed from '@/components/Feed'
import { useState } from 'react'

export default function FeedPage() {
  const [mode, setMode] = useState<'trending' | 'friends'>('trending')
  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="flex gap-2 mb-4">
        <button className={`px-3 py-1 rounded ${mode === 'trending' ? 'bg-blue-600 text-white' : 'border'}`} onClick={() => setMode('trending')}>Trending</button>
        <button className={`px-3 py-1 rounded ${mode === 'friends' ? 'bg-blue-600 text-white' : 'border'}`} onClick={() => setMode('friends')}>Friends</button>
      </div>

      <CreatePost onCreate={() => { /* reload feed: naive approach - reload page */ window.location.reload() }} />

      <div className="mt-6">
        <Feed type={mode} />
      </div>
    </div>
  )
}
