import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '../auth/[...nextauth]/route'

// Trending: compute tag velocities (posts per tag in last 24h) and return posts matching top tags
export async function GET(req: Request) {
  const url = new URL(req.url)
  const type = url.searchParams.get('type') || 'trending'
  const limit = Number(url.searchParams.get('limit') || '50')

  if (type === 'friends') {
    const session = await getServerSession(authOptions)
    if (!session) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 })
    const following = await prisma.follow.findMany({ where: { followerId: session.user.id }, select: { followingId: true } })
    const ids = following.map(f => f.followingId)
    const posts = await prisma.post.findMany({ where: { authorId: { in: ids } }, include: { author: true }, orderBy: { createdAt: 'desc' }, take: limit })
    return new Response(JSON.stringify(posts), { status: 200 })
  }

  // trending
  // 1) compute top tags by post count in last 24 hours
  const raw = await prisma.$queryRaw`
    SELECT tag, count(*) AS cnt FROM (
      SELECT unnest("tags") AS tag, "createdAt" FROM "Post" WHERE "createdAt" >= now() - interval '24 hours'
    ) t GROUP BY tag ORDER BY cnt DESC LIMIT 20
  `
  // raw is array of { tag, cnt }
  const topTags = (raw as any[]).map(r => r.tag)
  if (topTags.length === 0) {
    // fallback: return recent posts
    const recents = await prisma.post.findMany({ include: { author: true }, orderBy: { createdAt: 'desc' }, take: limit })
    return new Response(JSON.stringify(recents), { status: 200 })
  }

  // fetch posts that have any of the top tags, order by tag popularity then recency
  // keep it simple: fetch posts with tag overlap and order by createdAt desc
  const posts = await prisma.post.findMany({
    where: { tags: { hasSome: topTags } },
    include: { author: true },
    orderBy: { createdAt: 'desc' },
    take: limit
  })

  return new Response(JSON.stringify({ topTags, posts }), { status: 200 })
}
