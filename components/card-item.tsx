'use client'

import Image from 'next/image'
import { Card } from '@/lib/types'
import { CARD_CONDITIONS } from '@/lib/types'

interface CardItemProps {
  card: Card
  showDeleteButton?: boolean
  onDelete?: (cardId: string) => void
}

export function CardItem({ card, showDeleteButton, onDelete }: CardItemProps) {
  const mainImage = card.images?.[0]

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
      <div className="relative w-full pb-[125%]">
        {mainImage ? (
          <Image
            src={mainImage}
            alt={card.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
            <span className="text-gray-400">Sin imagen</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-bold text-lg text-onepiece-primary mb-2 truncate">{card.name}</h3>

        <div className="space-y-2 mb-4 text-sm">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Set:</span>
            <span className="font-semibold">{card.set}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Condición:</span>
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">
              {CARD_CONDITIONS[card.condition]}
            </span>
          </div>
        </div>

        <div className="border-t pt-3">
          <p className="text-2xl font-bold text-onepiece-accent">${card.price} ARS</p>
        </div>

        {showDeleteButton && onDelete && (
          <button
            onClick={() => onDelete(card.id)}
            className="mt-3 w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded transition-colors"
          >
            Eliminar
          </button>
        )}
      </div>
    </div>
  )
}
