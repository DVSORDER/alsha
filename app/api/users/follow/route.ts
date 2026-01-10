import { getServerSession } from 'next-auth/next'
import { authOptions } from '../../auth/[...nextauth]/route'
import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 })
  const body = await req.json()
  const { username } = body
  if (!username) return new Response(JSON.stringify({ error: 'username required' }), { status: 400 })
  const target = await prisma.user.findUnique({ where: { username } })
  if (!target) return new Response(JSON.stringify({ error: 'user not found' }), { status: 404 })
  if (target.id === session.user.id) return new Response(JSON.stringify({ error: 'cannot follow yourself' }), { status: 400 })
  try {
    const follow = await prisma.follow.create({ data: { followerId: session.user.id, followingId: target.id } })
    return new Response(JSON.stringify(follow), { status: 201 })
  } catch (e) {
    return new Response(JSON.stringify({ error: 'already following' }), { status: 409 })
  }
}

export async function DELETE(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 })
  const url = new URL(req.url)
  const username = url.searchParams.get('username')
  if (!username) return new Response(JSON.stringify({ error: 'username required' }), { status: 400 })
  const target = await prisma.user.findUnique({ where: { username } })
  if (!target) return new Response(JSON.stringify({ error: 'user not found' }), { status: 404 })
  const existing = await prisma.follow.findUnique({ where: { followerId_followingId: { followerId: session.user.id, followingId: target.id } } })
  if (!existing) return new Response(null, { status: 204 })
  await prisma.follow.delete({ where: { id: existing.id } })
  return new Response(null, { status: 204 })
}

export async function GET(req: Request) {
  // support ?type=followers|following&username=
  const url = new URL(req.url)
  const type = url.searchParams.get('type') || 'followers'
  const username = url.searchParams.get('username')
  if (!username) return new Response(JSON.stringify({ error: 'username required' }), { status: 400 })
  const user = await prisma.user.findUnique({ where: { username } })
  if (!user) return new Response(JSON.stringify({ error: 'user not found' }), { status: 404 })
  if (type === 'followers') {
    const rows = await prisma.follow.findMany({ where: { followingId: user.id }, include: { follower: true } })
    return new Response(JSON.stringify(rows.map(r => r.follower)), { status: 200 })
  }
  const rows = await prisma.follow.findMany({ where: { followerId: user.id }, include: { followingUser: true } })
  return new Response(JSON.stringify(rows.map(r => r.followingUser)), { status: 200 })
}
