import { getServerSession } from 'next-auth/next'
import { authOptions } from '../../auth/[...nextauth]/route'
import { prisma } from '@/lib/prisma'

export async function GET(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 })
  const url = new URL(req.url)
  const username = url.searchParams.get('username')
  if (!username) return new Response(JSON.stringify({ error: 'username required' }), { status: 400 })
  const target = await prisma.user.findUnique({ where: { username } })
  if (!target) return new Response(JSON.stringify({ error: 'user not found' }), { status: 404 })
  const existing = await prisma.follow.findUnique({ where: { followerId_followingId: { followerId: session.user.id, followingId: target.id } } })
  return new Response(JSON.stringify({ following: !!existing }), { status: 200 })
}
