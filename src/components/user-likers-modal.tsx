'use client'

import { UserProfile } from '@/lib/types'
import Link from 'next/link'

export function UserLikersModal({ likers }: { likers: UserProfile[] }) {
  if (likers.length === 0) {
    return null
  }

  return (
    <div className="bg-gray-50 rounded-lg p-4 mt-4">
      <h3 className="font-semibold text-gray-800 mb-3">
        {likers.length} usuario{likers.length !== 1 ? 's' : ''} confia en este vendedor
      </h3>
      <div className="flex flex-wrap gap-3">
        {likers.map((liker) => (
          <Link
            key={liker.user_id}
            href={`/users/${liker.username}`}
            className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg hover:border-onepiece-gold transition-colors"
          >
            {liker.profile_image_url ? (
              <img
                src={liker.profile_image_url}
                alt={liker.display_name}
                className="w-6 h-6 rounded-full object-cover"
              />
            ) : (
              <span className="text-sm">👤</span>
            )}
            <span className="text-sm font-medium text-gray-700">{liker.display_name}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
