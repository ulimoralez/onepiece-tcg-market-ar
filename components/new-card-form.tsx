'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createCard } from '@/lib/actions'
import { CARD_CONDITIONS, ConditionType } from '@/lib/types'
import { ImageUpload } from './image-upload'
import { AlertCircle } from 'lucide-react'

export function NewCardForm() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>('')
  const [imageUrls, setImageUrls] = useState<string[]>([])

  const [formData, setFormData] = useState({
    name: '',
    set: '',
    condition: 'near-mint' as ConditionType,
    price: '',
    description: '',
  })

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (!formData.name.trim()) {
        setError('El nombre de la carta es requerido')
        return
      }

      if (!formData.set.trim()) {
        setError('El set de la carta es requerido')
        return
      }

      if (!formData.price || isNaN(parseFloat(formData.price))) {
        setError('Ingresa un precio válido')
        return
      }

      if (imageUrls.length === 0) {
        setError('Debes subir al menos una imagen')
        return
      }

      const result = await createCard({
        name: formData.name,
        set: formData.set,
        condition: formData.condition,
        price: parseFloat(formData.price),
        description: formData.description,
        imageUrls,
      })

      if ('error' in result) {
        setError(result.error)
      } else {
        router.push('/dashboard')
      }
    } catch (err) {
      setError('Error al crear la carta')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white rounded-lg shadow p-6">
      {error && (
        <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded text-red-800">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p>{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Nombre de la Carta *
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Ej: Monkey D. Luffy"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-onepiece-gold"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Set de la Carta *
          </label>
          <input
            type="text"
            required
            value={formData.set}
            onChange={(e) => setFormData({ ...formData, set: e.target.value })}
            placeholder="Ej: OP-01 Romance Dawn"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-onepiece-gold"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Condición *
          </label>
          <select
            value={formData.condition}
            onChange={(e) => setFormData({ ...formData, condition: e.target.value as ConditionType })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-onepiece-gold"
          >
            {Object.entries(CARD_CONDITIONS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Precio (ARS) *
          </label>
          <input
            type="number"
            required
            min="0"
            step="0.01"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            placeholder="Ej: 5000"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-onepiece-gold"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Descripción
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Añade detalles adicionales sobre la carta..."
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-onepiece-gold"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Imágenes de la Carta * (máximo 4)
        </label>
        <ImageUpload onImagesAdded={setImageUrls} maxImages={4} />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-onepiece-gold text-onepiece-primary font-bold py-3 rounded-lg hover:bg-yellow-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Publicando...' : 'Publicar Carta'}
      </button>
    </form>
  )
}
