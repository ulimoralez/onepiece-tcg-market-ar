'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase-client'
import { NewCardForm } from '@/components/new-card-form'
import { ArrowLeft } from 'lucide-react'

export default function NewCardPage() {
  const router = useRouter()
  const [session, setSession] = useState<any>(null)
  const [loading, setLoading] = useState(true)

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
      setLoading(false)
    }

    getSession()
  }, [router])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="inline-block animate-spin border-4 border-onepiece-gold border-t-transparent rounded-full w-12 h-12"></div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link
        href="/dashboard"
        className="flex items-center gap-2 text-onepiece-gold hover:text-yellow-500 mb-8 font-semibold"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver al Dashboard
      </Link>

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-onepiece-primary mb-2">Publicar Nueva Carta</h1>
        <p className="text-gray-600">Completa el formulario para listar tu carta en el marketplace</p>
      </div>

      <NewCardForm />
    </div>
  )
}
