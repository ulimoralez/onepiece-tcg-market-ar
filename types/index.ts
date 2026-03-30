// Type definitions and interfaces for OnePieceMarket AR

export type ConditionType = 'mint' | 'near-mint' | 'lightly-played' | 'moderately-played' | 'heavily-played'

/**
 * Card object from database
 */
export interface Card {
  id: string
  user_id: string
  name: string
  set: string
  condition: ConditionType
  price: number
  description: string
  images: string[]
  created_at: string
  updated_at: string
}

/**
 * User object from Supabase Auth
 */
export interface User {
  id: string
  email: string
  display_name?: string
  user_metadata?: {
    display_name?: string
  }
}

/**
 * API Response types
 */
export interface ApiResponse<T> {
  data?: T
  error?: string
}

/**
 * Form input types
 */
export interface CreateCardInput {
  name: string
  set: string
  condition: ConditionType
  price: number
  description: string
  imageUrls: string[]
}

/**
 * UI Component props
 */
export interface CardGridProps {
  cards: Card[]
  showDeleteButtons?: boolean
  onDeleteCard?: (cardId: string) => void
}

export interface CardItemProps {
  card: Card
  showDeleteButton?: boolean
  onDelete?: (cardId: string) => void
}

export interface ImageUploadProps {
  onImagesAdded: (urls: string[]) => void
  maxImages?: number
}

export interface NavbarProps {}

export interface FooterProps {}

export interface NewCardFormProps {}

/**
 * Condition display values
 */
export const CARD_CONDITIONS: Record<ConditionType, string> = {
  'mint': 'Mint (M)',
  'near-mint': 'Near Mint (NM)',
  'lightly-played': 'Lightly Played (LP)',
  'moderately-played': 'Moderately Played (MP)',
  'heavily-played': 'Heavily Played (HP)',
}

/**
 * Valid sets (puedes agregar más)
 */
export const CARD_SETS = [
  'OP-01 Romance Dawn',
  'OP-02 Paramount War',
  'OP-03 Pillars of Strength',
  'OP-04 Governor Empress',
  'OP-05 Awakening of the New Era',
]
