export function Footer() {
  return (
    <footer className="bg-onepiece-primary text-white py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center">
          <p className="text-gray-300">OnePieceMarket AR © {new Date().getFullYear()}</p>
          <p className="text-sm text-gray-400 mt-2">
            Un marketplace para coleccionistas de One Piece TCG en Argentina
          </p>
        </div>
      </div>
    </footer>
  )
}
