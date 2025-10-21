'use client'

import { signOut, useSession } from 'next-auth/react'
import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const { data: session } = useSession()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="bg-green-50 border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-3xl">🌿</span>
            <span className="text-2xl font-bold text-green-700">GreenSouq</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8 items-center">
            <Link
              href="/"
              className="text-gray-700 hover:text-green-700 transition font-medium"
            >
              Home
            </Link>
            <Link
              href="/products"
              className="text-gray-700 hover:text-green-700 transition font-medium"
            >
              Products
            </Link>
            {session && (
              <Link
                href="/favorites"
                className="text-gray-700 hover:text-green-700 transition font-medium"
              >
                ♡ Favorites
              </Link>
            )}

            {session ? (
              <div className="flex gap-4 items-center ml-4 pl-4 border-l">
                <span className="text-sm text-gray-600">{session.user?.email}</span>
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition text-sm font-medium"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="text-gray-700 hover:text-green-700 transition font-medium"
                >
                  Login
                </Link>
                <Link
                  href="/auth/register"
                  className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition font-medium"
                >
                  Register
                </Link>
              </>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-3">
            <Link href="/" className="text-gray-700 hover:text-green-700 py-2">
              Home
            </Link>
            <Link href="/products" className="text-gray-700 hover:text-green-700 py-2">
              Products
            </Link>
            {session && (
              <Link href="/favorites" className="text-gray-700 hover:text-green-700 py-2">
                Favorites
              </Link>
            )}
            {session ? (
              <button
                onClick={() => signOut()}
                className="bg-red-600 text-white px-4 py-2 rounded text-left"
              >
                Logout
              </button>
            ) : (
              <>
                <Link href="/auth/login" className="text-gray-700 hover:text-green-700 py-2">
                  Login
                </Link>
                <Link
                  href="/auth/register"
                  className="bg-green-700 text-white px-4 py-2 rounded"
                >
                  Register
                </Link>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  )
}