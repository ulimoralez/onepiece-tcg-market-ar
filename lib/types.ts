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
