import { createUser } from '@/lib/auth'

export async function POST(req: Request) {
  const body = await req.json()
  const { username, email, password } = body
  if (!username || !email || !password) return new Response(JSON.stringify({ error: 'missing fields' }), { status: 400 })
  try {
    const user = await createUser({ username, email, password })
    return new Response(JSON.stringify({ id: user.id, username: user.username, email: user.email }), { status: 201 })
  } catch (e) {
    return new Response(JSON.stringify({ error: 'user exists or error' }), { status: 409 })
  }
}
