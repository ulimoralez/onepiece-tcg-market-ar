import { getUserProfile, getUserLikers, checkIfUserLiked } from '@/lib/actions'
import { getSession } from '@/lib/supabase-server'
import Link from 'next/link'
import { Heart, MapPin, ArrowLeft } from 'lucide-react'
import { LikeButton } from '@/components/like-button'
import { UserLikersModal } from '@/components/user-likers-modal'

export default async function UserProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params
  const [profile, session] = await Promise.all([getUserProfile(username), getSession()])

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-onepiece-primary mb-4">Usuario no encontrado</h1>
          <Link href="/" className="text-onepiece-gold hover:text-yellow-500">
            Volver al inicio
          </Link>
        </div>
      </div>
    )
  }

  const likers = await getUserLikers(profile.user_id)
  const currentUserLiked = session ? await checkIfUserLiked(profile.user_id) : false
  const isOwnProfile = session?.user?.id === profile.user_id

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        {/* Back Button */}
        <Link href="/" className="flex items-center gap-2 text-onepiece-gold hover:text-yellow-500 mb-8">
          <ArrowLeft className="w-4 h-4" />
          Volver
        </Link>

        {/* Profile Card */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Header Background */}
          <div className="h-32 bg-gradient-to-r from-onepiece-primary to-onepiece-gold"></div>

          {/* Profile Header */}
          <div className="px-8 pb-8">
            {/* Profile Image */}
            <div className="flex items-end gap-6 -mt-16 mb-6">
              {profile.profile_image_url ? (
                <img
                  src={profile.profile_image_url}
                  alt={profile.display_name}
                  className="w-32 h-32 rounded-full border-4 border-white object-cover"
                />
              ) : (
                <div className="w-32 h-32 rounded-full border-4 border-white bg-gray-300 flex items-center justify-center">
                  <span className="text-4xl">👤</span>
                </div>
              )}

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h1 className="text-3xl font-bold text-onepiece-primary">{profile.display_name}</h1>
                    <p className="text-gray-600">@{profile.username}</p>
                  </div>

                  {/* Edit/Like Button */}
                  {isOwnProfile ? (
                    <Link
                      href="/profile/edit"
                      className="px-6 py-2 bg-onepiece-gold text-onepiece-primary font-bold rounded-lg hover:bg-yellow-500 transition-colors"
                    >
                      Editar Perfil
                    </Link>
                  ) : session ? (
                    <LikeButton userId={profile.user_id} initialLiked={currentUserLiked} />
                  ) : null}
                </div>
              </div>
            </div>

            {/* Location */}
            {profile.location && (
              <div className="flex items-center gap-2 text-gray-600 mb-4">
                <MapPin className="w-4 h-4" />
                <span>{profile.location}</span>
              </div>
            )}

            {/* Bio */}
            {profile.bio && <p className="text-gray-700 mb-6">{profile.bio}</p>}

            {/* Likes Section */}
            <div className="border-t pt-6">
              <div className="flex items-center gap-2 mb-4">
                <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                <span className="font-semibold text-gray-800">{profile.likes_count} usuarios confían en este vendedor</span>
              </div>

              {/* Likers List */}
              {likers.length > 0 && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-800 mb-3">Usuarios que confían:</h3>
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
              )}
            </div>
          </div>
        </div>

        {/* User's Cards Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-onepiece-primary mb-6">Cartas publicadas por {profile.display_name}</h2>
          {/* TODO: Implement card listings from this user */}
          <div className="bg-white rounded-lg shadow p-8 text-center text-gray-600">
            <p>Las cartas de este usuario se mostrarán aquí</p>
          </div>
        </div>
      </div>
    </div>
  )
}
