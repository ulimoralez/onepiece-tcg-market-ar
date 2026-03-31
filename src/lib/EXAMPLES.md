// Ejemplo de uso de Server Actions en componentes client

import { createCard, uploadCardImage, deleteCard, getAllCards, getUserCards } from '@/lib/actions'

// ============================================
// CREAR UNA NUEVA CARTA
// ============================================

export async function exampleCreateCard() {
  const result = await createCard({
    name: 'Monkey D. Luffy',
    set: 'OP-01 Romance Dawn',
    condition: 'near-mint',
    price: 5000,
    description: 'Super rara! En excelente estado',
    imageUrls: ['https://ejemplo.com/luffy1.jpg', 'https://ejemplo.com/luffy2.jpg'],
  })

  if ('error' in result) {
    console.error('Error:', result.error)
  } else {
    console.log('Carta creada:', result.id)
  }
}

// ============================================
// SUBIR UNA IMAGEN
// ============================================

export async function exampleUploadImage(file: File) {
  const result = await uploadCardImage(file)

  if ('error' in result) {
    console.error('Error al subir:', result.error)
  } else {
    console.log('Imagen subida en:', result.url)
  }
}

// ============================================
// OBTENER TODAS LAS CARTAS (público)
// ============================================

export async function exampleGetAllCards() {
  const cards = await getAllCards()
  console.log(`Found ${cards.length} cards`)

  cards.forEach((card) => {
    console.log(`- ${card.name} (${card.set}): $${card.price} ARS`)
  })
}

// ============================================
// OBTENER MIS CARTAS (protegido)
// ============================================

export async function exampleGetUserCards() {
  const myCards = await getUserCards()
  console.log(`You have ${myCards.length} listings`)
}

// ============================================
// ELIMINAR UNA CARTA
// ============================================

export async function exampleDeleteCard(cardId: string) {
  const result = await deleteCard(cardId)

  if ('error' in result) {
    console.error('Error al eliminar:', result.error)
  } else {
    console.log('Carta eliminada correctamente')
  }
}

// ============================================
// USO EN UN COMPONENTE CLIENT COMPONENT
// ============================================

/*
'use client'

import { useTransition } from 'react'
import { createCard } from '@/lib/actions'

export function MyCardForm() {
  const [pending, startTransition] = useTransition()

  const handleSubmit = async (formData: FormData) => {
    startTransition(async () => {
      const result = await createCard({
        name: formData.get('name') as string,
        set: formData.get('set') as string,
        condition: formData.get('condition') as any,
        price: parseFloat(formData.get('price') as string),
        description: formData.get('description') as string,
        imageUrls: [], // Array de URLs
      })

      if ('error' in result) {
        alert(result.error)
      } else {
        alert('¡Carta publicada!')
      }
    })
  }

  return (
    <form action={handleSubmit}>
      <input name="name" type="text" required />
      <button type="submit" disabled={pending}>
        {pending ? 'Publicando...' : 'Publicar'}
      </button>
    </form>
  )
}
*/
