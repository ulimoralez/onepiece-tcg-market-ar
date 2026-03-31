'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase-client'
import { CardGrid } from '@/components/card-grid'
import { getUserCards, deleteCard } from '@/lib/actions'
import { Card } from '@/lib/types'
import { Plus, AlertCircle } from 'lucide-react'

export default function DashboardPage() {
  const router = useRouter()
  const [session, setSession] = useState<any>(null)
  const [cards, setCards] = useState<Card[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string>('')

  useEffect(() => {
    const supabase = createClient()

    const getSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (!session) {
        router.push('/auth/login')
        return
      }

      setSession(session)
      loadCards()
    }

    getSession()
  }, [router])

  const loadCards = async () => {
    setLoading(true)
    setError('')
    try {
      const userCards = await getUserCards()
      setCards(userCards)
    } catch (err) {
      setError('Error al cargar tus cartas')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteCard = async (cardId: string) => {
    if (!confirm('¿Estás seguro de que quieres eliminar esta carta?')) {
      return
    }

    const result = await deleteCard(cardId)

    if ('error' in result) {
      alert(result.error)
    } else {
      setCards((prev) => prev.filter((card) => card.id !== cardId))
    }
  }

  if (!session && !loading) {
    return null
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-bold text-onepiece-primary mb-2">Mi Dashboard</h1>
          <p className="text-gray-600">Gestiona tus publicaciones de cartas</p>
        </div>
        <Link
          href="/dashboard/new"
          className="flex items-center gap-2 bg-onepiece-gold text-onepiece-primary font-bold px-6 py-3 rounded-lg hover:bg-yellow-500 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Publicar Nueva Carta
        </Link>
      </div>

      {error && (
        <div className="mb-8 flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded text-red-800">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin border-4 border-onepiece-gold border-t-transparent rounded-full w-12 h-12"></div>
          <p className="text-gray-600 mt-4">Cargando tus cartas...</p>
        </div>
      ) : (
        <>
          <h2 className="text-2xl font-bold text-onepiece-primary mb-6">
            Tus Publicaciones ({cards.length})
          </h2>
          <CardGrid
            cards={cards}
            showDeleteButtons={true}
            onDeleteCard={handleDeleteCard}
          />
        </>
      )}
    </div>
  )
}
