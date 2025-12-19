import { useState } from 'react'

const Navbar = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex-shrink-0">
            <span className="text-2xl font-bold text-red-500">airbnb</span>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md">
            <div className="w-full px-4 py-2 border border-gray-300 rounded-full flex items-center gap-3 hover:shadow-lg transition">
              <span className="text-sm font-semibold text-gray-700">Anywhere</span>
              <span className="text-gray-300">|</span>
              <span className="text-sm text-gray-500">Any week</span>
              <span className="text-gray-300">|</span>
              <span className="text-sm text-gray-500">Add guests</span>
              <button className="ml-auto text-red-500">🔍</button>
            </div>
          </div>

          {/* Right Menu */}
          <div className="flex items-center gap-4">
            <button className="text-sm font-semibold text-gray-700 hover:bg-gray-100 px-3 py-2 rounded-full">
              Become a host
            </button>
            <button className="text-2xl">🌐</button>
            <button className="flex items-center gap-2 border border-gray-300 rounded-full px-3 py-2 hover:shadow-md transition">
              <span>☰</span>
              <span>👤</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar