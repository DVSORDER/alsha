'use client'

import { useEffect, useState } from 'react'

export default function FollowButton({ username }: { username: string }) {
  const [following, setFollowing] = useState<boolean | null>(null)
  const [loading, setLoading] = useState(false)

  async function load() {
    const res = await fetch(`/api/users/follow/status?username=${encodeURIComponent(username)}`)
    if (res.ok) {
      const data = await res.json()
      setFollowing(Boolean(data.following))
    } else {
      setFollowing(false)
    }
  }

  useEffect(() => { load() }, [username])

  async function toggle() {
    setLoading(true)
    if (following) {
      await fetch(`/api/users/follow?username=${encodeURIComponent(username)}`, { method: 'DELETE' })
      setFollowing(false)
    } else {
      await fetch('/api/users/follow', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username }) })
      setFollowing(true)
    }
    setLoading(false)
  }

  if (following === null) return <button className="px-2 py-1 border rounded">…</button>
  return (
    <button className={`px-2 py-1 rounded ${following ? 'bg-gray-200' : 'bg-blue-600 text-white'}`} onClick={toggle} disabled={loading}>
      {following ? 'Unfollow' : 'Follow'}
    </button>
  )
}
