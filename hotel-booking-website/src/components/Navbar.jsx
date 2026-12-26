
import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl md:text-3xl font-bold text-blue-950">
          Grand <span className="text-amber-600">Horizon</span>
        </h1>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-7 text-gray-700 font-medium">

          <a href="/" className="hover:text-amber-600 transition">Home</a>

          <a href="/rooms" className="hover:text-amber-600 transition">Rooms</a>

          <a href="/food" className="hover:text-amber-600 transition">Food</a>

          <a href="/about" className="hover:text-amber-600 transition">About</a>

          <a href="/gallery" className="hover:text-amber-600 transition">Gallery</a>

          <a href="/contact" className="hover:text-amber-600 transition">Contact</a>

        </div>

        {/* Book Now Button */}
        <button className="hidden md:block bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg transition">
          Book Now
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-blue-950"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-5 px-6 pb-6 text-gray-700 font-medium">

          <a href="/" onClick={() => setMenuOpen(false)}>Home</a>

          <a href="/rooms" onClick={() => setMenuOpen(false)}>Rooms</a>

          <a href="/food" onClick={() => setMenuOpen(false)}>Food</a>

          <a href="/about" onClick={() => setMenuOpen(false)}>About</a>

          <a href="/gallery" onClick={() => setMenuOpen(false)}>Gallery</a>

          <a href="/contact" onClick={() => setMenuOpen(false)}>Contact</a>

          <button className="bg-amber-600 text-white py-3 rounded-lg">
            Book Now
          </button>

        </div>
      )}

    </nav>
  )
}

export default Navbar
