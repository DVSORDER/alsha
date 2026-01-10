import { getServerSession } from 'next-auth/next'
import { authOptions } from '../auth/[...nextauth]/route'
import { prisma } from '@/lib/prisma'

export async function GET(req: Request) {
  const url = new URL(req.url)
  const limit = Number(url.searchParams.get('limit') || '50')
  const posts = await prisma.post.findMany({
    include: { author: true },
    orderBy: { createdAt: 'desc' },
    take: limit
  })
  return new Response(JSON.stringify(posts), { status: 200 })
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 })
  const body = await req.json()
  const { content, tags } = body
  if (!content || typeof content !== 'string') return new Response(JSON.stringify({ error: 'Invalid content' }), { status: 400 })
  const tagsArr = Array.isArray(tags) ? tags.map(String) : []
  const post = await prisma.post.create({ data: { content, tags: tagsArr, authorId: session.user.id } })
  return new Response(JSON.stringify(post), { status: 201 })
}
