'use client'

import { Card } from '@/lib/types'
import { CardItem } from './card-item'

interface CardGridProps {
  cards: Card[]
  showDeleteButtons?: boolean
  onDeleteCard?: (cardId: string) => void
}

export function CardGrid({ cards, showDeleteButtons = false, onDeleteCard }: CardGridProps) {
  if (cards.length === 0) {
    return (
      <div className="col-span-full text-center py-12">
        <p className="text-gray-500 text-lg">No hay cartas disponibles</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {cards.map((card) => (
        <CardItem
          key={card.id}
          card={card}
          showDeleteButton={showDeleteButtons}
          onDelete={onDeleteCard}
        />
      ))}
    </div>
  )
}
