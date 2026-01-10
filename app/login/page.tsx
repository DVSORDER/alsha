'use client'

import { useState } from 'react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const res = await fetch('/api/auth/callback/credentials', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ callbackUrl: '/', email, password })
    })
    if (res.ok) {
      window.location.href = '/'
    } else {
      setError('Invalid credentials')
    }
    setLoading(false)
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full p-2 border rounded" placeholder="email" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="w-full p-2 border rounded" placeholder="password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        {error && <div className="text-red-500">{error}</div>}
        <button className="bg-blue-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button>
      </form>
      <div className="mt-4 text-sm text-gray-500">No account? Create one via API or seed a test user (see README).</div>
    </div>
  )
}
