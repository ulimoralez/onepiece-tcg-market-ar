import { getOrCreateUserProfile } from '@/lib/actions'
import { getSession } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'

export default async function ProfileRedirectPage() {
  const [profile, session] = await Promise.all([
    getOrCreateUserProfile(),
    getSession(),
  ])

  if (!session) {
    redirect('/auth/login')
  }

  if ('error' in profile) {
    redirect('/auth/login')
  }

  // Redirect to user's profile page
  redirect(`/users/${profile.username}`)
}
