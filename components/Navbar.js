import { useState } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  
  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0">
              <div className="text-2xl font-bold text-primary">
                BMM Bible School
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-primary transition">
              Home
            </Link>
            <Link href="/school" className="text-gray-700 hover:text-primary transition">
              School
            </Link>
            <Link href="/church" className="text-gray-700 hover:text-primary transition">
              Church
            </Link>
            <Link href="/cell" className="text-gray-700 hover:text-primary transition">
              Cell
            </Link>
            <Link href="/login" className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Login
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-primary focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link href="/" className="block text-gray-700 hover:text-primary transition">
              Home
            </Link>
            <Link href="/school" className="block text-gray-700 hover:text-primary transition">
              School
            </Link>
            <Link href="/church" className="block text-gray-700 hover:text-primary transition">
              Church
            </Link>
            <Link href="/cell" className="block text-gray-700 hover:text-primary transition">
              Cell
            </Link>
            <Link href="/login" className="block bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-center">
              Login
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}