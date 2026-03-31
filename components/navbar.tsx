'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase-client'
import { LogOut, LogIn, Home, LayoutDashboard, User } from 'lucide-react'

export function Navbar() {
  const [session, setSession] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const supabase = createClient()

    const getSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession()
      setSession(session)
      setLoading(false)
    }

    getSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    setSession(null)
  }

  return (
    <nav className="bg-onepiece-primary text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-onepiece-gold">
            <span>🏴‍☠️</span>
            <span>OnePieceMarket AR</span>
          </Link>

          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="flex items-center gap-2 hover:text-onepiece-gold transition-colors"
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Inicio</span>
            </Link>

            {!loading && (
              <>
                {session ? (
                  <>
                    <Link
                      href="/"
                      className="flex items-center gap-2 hover:text-onepiece-gold transition-colors"
                    >
                      <Home className="w-4 h-4" />
                      <span className="hidden sm:inline">Inicio</span>
                    </Link>
                    <Link
                      href="/profile"
                      className="flex items-center gap-2 hover:text-onepiece-gold transition-colors"
                    >
                      <User className="w-4 h-4" />
                      <span className="hidden sm:inline">Mi Perfil</span>
                    </Link>
                    <Link
                      href="/dashboard"
                      className="flex items-center gap-2 hover:text-onepiece-gold transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      <span className="hidden sm:inline">Dashboard</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 hover:text-onepiece-gold transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="hidden sm:inline">Salir</span>
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/"
                      className="flex items-center gap-2 hover:text-onepiece-gold transition-colors"
                    >
                      <Home className="w-4 h-4" />
                      <span className="hidden sm:inline">Inicio</span>
                    </Link>
                    <Link
                      href="/auth/login"
                      className="flex items-center gap-2 hover:text-onepiece-gold transition-colors"
                    >
                      <LogIn className="w-4 h-4" />
                      <span className="hidden sm:inline">Ingresar</span>
                    </Link>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
