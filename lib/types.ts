export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Card {
  id: string
  user_id: string
  name: string
  set: string
  condition: 'mint' | 'near-mint' | 'lightly-played' | 'moderately-played' | 'heavily-played'
  price: number
  description: string
  images: string[]
  created_at: string
  updated_at: string
}

export interface User {
  id: string
  email: string
  display_name?: string
}

export type ConditionType = 'mint' | 'near-mint' | 'lightly-played' | 'moderately-played' | 'heavily-played'

export const CARD_CONDITIONS: Record<ConditionType, string> = {
  'mint': 'Mint',
  'near-mint': 'Near Mint',
  'lightly-played': 'Lightly Played',
  'moderately-played': 'Moderately Played',
  'heavily-played': 'Heavily Played',
}

export interface UserProfile {
  id: string
  user_id: string
  username: string
  display_name: string
  bio: string
  location: string
  profile_image_url: string
  likes_count: number
  created_at: string
  updated_at: string
}

export interface UserLike {
  id: string
  liker_user_id: string
  liked_user_id: string
  created_at: string
}

export interface UpdateProfileInput {
  display_name?: string
  bio?: string
  location?: string
}
