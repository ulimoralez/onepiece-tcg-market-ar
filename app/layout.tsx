import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import './globals.css'

export const metadata: Metadata = {
  title: 'OnePieceMarket AR - Marketplace de Cartas One Piece TCG',
  description: 'Compra y vende cartas de One Piece TCG en Argentina',
  viewport: 'width=device-width, initial-scale=1',
  openGraph: {
    title: 'OnePieceMarket AR',
    description: 'Marketplace de cartas One Piece TCG para Argentina',
    type: 'website',
    locale: 'es_AR',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
