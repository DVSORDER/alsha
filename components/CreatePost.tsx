'use client'

import { useState } from 'react'

export default function CreatePost({ onCreate }: { onCreate?: () => void }) {
  const [content, setContent] = useState('')
  const [tags, setTags] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!content.trim()) return
    setLoading(true)
    await fetch('/api/posts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ content: content.trim(), tags: tags.split(',').map(t => t.trim()).filter(Boolean) }) })
    setContent('')
    setTags('')
    setLoading(false)
    onCreate?.()
  }

  return (
    <form onSubmit={submit} className="border p-4 rounded space-y-2">
      <textarea className="w-full p-2 border rounded" placeholder="What's happening?" value={content} onChange={e => setContent(e.target.value)} />
      <input className="w-full p-2 border rounded" placeholder="tags, comma separated" value={tags} onChange={e => setTags(e.target.value)} />
      <div className="flex justify-end">
        <button className="bg-blue-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? 'Posting...' : 'Post'}</button>
      </div>
    </form>
  )
}
