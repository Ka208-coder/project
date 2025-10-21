'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { usePathname } from 'next/navigation'

interface NavigationLink {
  name: string
  href: string
  icon?: string
}

export default function Navigation() {
  const { data: session, status } = useSession()
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  // Navigation links for unauthenticated users
  const publicLinks: NavigationLink[] = [
    { name: 'Home', href: '/', icon: '🏠' },
    { name: 'Products', href: '/products', icon: '🌿' },
  ]

  // Navigation links for authenticated users
  const authenticatedLinks: NavigationLink[] = [
    { name: 'Home', href: '/', icon: '🏠' },
    { name: 'Products', href: '/products', icon: '🌿' },
    { name: 'Favorites', href: '/favorites', icon: '♡' },
  ]

  // Determine which links to show
  const navLinks = session ? authenticatedLinks : publicLinks

  // Check if a link is active
  const isActive = (href: string) => pathname === href

  // Handle mobile menu toggle
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  // Handle dropdown toggle
  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen)
  }

  // Close menus when a link is clicked
  const handleLinkClick = () => {
    setMobileMenuOpen(false)
    setDropdownOpen(false)
  }

  // Handle logout
  const handleLogout = async () => {
    await signOut({ callbackUrl: '/' })
    handleLinkClick()
  }

  return (
    <nav className="bg-green-50 border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <span className="text-2xl">🌿</span>
            <span className="text-xl font-bold text-green-700 hidden sm:inline">
              GreenSouq
            </span>
          </Link>

          {/* Desktop Navigation - Center */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg transition font-medium flex items-center gap-2 ${
                  isActive(link.href)
                    ? 'bg-green-700 text-white'
                    : 'text-gray-700 hover:text-green-700 hover:bg-green-100'
                }`}
              >
                <span>{link.icon}</span>
                <span>{link.name}</span>
              </Link>
            ))}
          </div>

          {/* Desktop Navigation - Right Side (Auth) */}
          <div className="hidden md:flex items-center gap-4">
            {status === 'loading' ? (
              <div className="text-sm text-gray-600">Loading...</div>
            ) : session ? (
              // Authenticated User Menu
              <div className="relative">
                <button
                  onClick={toggleDropdown}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-100 text-green-700 hover:bg-green-200 transition font-semibold"
                >
                  <span>👤</span>
                  <span className="text-sm truncate max-w-xs">
                    {session.user?.email?.split('@')[0]}
                  </span>
                  <span className={`transition ${dropdownOpen ? 'rotate-180' : ''}`}>
                    ▼
                  </span>
                </button>

                {/* Dropdown Menu */}
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    <div className="px-4 py-2 border-b">
                      <p className="text-xs text-gray-600">Signed in as</p>
                      <p className="font-semibold text-gray-900 truncate">
                        {session.user?.email}
                      </p>
                    </div>

                    <Link
                      href="/favorites"
                      onClick={handleLinkClick}
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition flex items-center gap-2"
                    >
                      <span>♡</span>
                      <span>My Favorites</span>
                    </Link>

                    <Link
                      href="/products"
                      onClick={handleLinkClick}
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition flex items-center gap-2"
                    >
                      <span>🛍️</span>
                      <span>Shopping</span>
                    </Link>

                    <div className="border-t px-4 py-2">
                      <button
                        onClick={handleLogout}
                        className="w-full text-left text-red-600 hover:bg-red-50 px-0 py-2 transition font-semibold flex items-center gap-2"
                      >
                        <span>🚪</span>
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              // Unauthenticated User Links
              <>
                <Link
                  href="/auth/login"
                  className="px-4 py-2 text-gray-700 hover:text-green-700 font-semibold transition"
                >
                  Login
                </Link>
                <Link
                  href="/auth/register"
                  className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition font-semibold"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-200 transition"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <span className="text-2xl">✕</span>
            ) : (
              <span className="text-2xl">☰</span>
            )}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 animate-in fade-in slide-in-from-top-2 duration-200">
            {/* Mobile Navigation Links */}
            <div className="space-y-2 mb-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`block px-4 py-3 rounded-lg transition font-medium flex items-center gap-2 ${
                    isActive(link.href)
                      ? 'bg-green-700 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <span>{link.icon}</span>
                  <span>{link.name}</span>
                </Link>
              ))}
            </div>

            {/* Mobile Auth Section */}
            <div className="border-t pt-4 space-y-2">
              {status === 'loading' ? (
                <div className="text-sm text-gray-600 px-4 py-2">Loading...</div>
              ) : session ? (
                <>
                  <div className="px-4 py-2 bg-green-100 rounded-lg">
                    <p className="text-xs text-gray-600">Signed in as</p>
                    <p className="font-semibold text-gray-900 text-sm truncate">
                      {session.user?.email}
                    </p>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-semibold flex items-center gap-2 justify-center"
                  >
                    <span>🚪</span>
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/auth/login"
                    onClick={handleLinkClick}
                    className="block px-4 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition font-semibold text-center"
                  >
                    Login
                  </Link>
                  <Link
                    href="/auth/register"
                    onClick={handleLinkClick}
                    className="block px-4 py-3 bg-green-700 text-white rounded-lg hover:bg-green-800 transition font-semibold text-center"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}