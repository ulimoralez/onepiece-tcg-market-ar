import { CardGrid } from '@/components/card-grid'
import { getAllCards } from '@/lib/actions'

export const revalidate = 60 // Revalidate at most every 60 seconds

export default async function Home() {
  const cards = await getAllCards()

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-onepiece-primary mb-4">
          Marketplace de Cartas One Piece TCG
        </h1>
        <p className="text-lg text-gray-600">
          Compra y vende las mejores cartas de One Piece Trading Card Game en Argentina
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-onepiece-primary mb-6">
          Cartas Disponibles ({cards.length})
        </h2>
        <CardGrid cards={cards} />
      </div>
    </div>
  )
}
