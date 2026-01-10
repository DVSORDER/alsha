'use client'

import dynamic from 'next/dynamic'
const FollowButton = dynamic(() => import('./FollowButton'), { ssr: false })

export default function PostCard({ post }: { post: any }) {
  return (
    <div className="border p-4 rounded">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">@{post.author?.username}</p>
        {/* Follow button */}
        <div>
          {/* Show follow button unless it's the current user - FollowButton handles auth errors */}
          {/* @ts-ignore */}
          <FollowButton username={post.author?.username} />
        </div>
      </div>
      <p className="mt-2">{post.content}</p>
      <div className="text-xs text-gray-400 mt-2">{post.tags?.map((t: string) => `#${t}`).join(' ')}</div>
      <div className="text-xs text-gray-400 mt-1">{new Date(post.createdAt).toLocaleString()}</div>
    </div>
  )
}
