'use client'

import { toggleUserLike } from '@/lib/actions'
import { Heart } from 'lucide-react'
import { useState } from 'react'

export function LikeButton({ userId, initialLiked }: { userId: string; initialLiked: boolean }) {
  const [liked, setLiked] = useState(initialLiked)
  const [loading, setLoading] = useState(false)

  const handleToggle = async () => {
    setLoading(true)
    const result = await toggleUserLike(userId)

    if (!('error' in result)) {
      setLiked(result.liked)
    }

    setLoading(false)
  }

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className={`px-6 py-2 font-bold rounded-lg transition-colors disabled:opacity-50 ${
        liked
          ? 'bg-red-500 text-white hover:bg-red-600'
          : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
      }`}
    >
      <div className="flex items-center gap-2">
        <Heart className={`w-5 h-5 ${liked ? 'fill-white' : ''}`} />
        {liked ? 'Confianza dada' : 'Confiar en vendedor'}
      </div>
    </button>
  )
}
