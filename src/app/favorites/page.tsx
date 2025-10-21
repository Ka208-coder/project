'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FavoritesInput from '@/components/FavoritesInput'
import FavoritesList from '@/components/FavoritesList'
import { Favorite } from '@/lib/types'

export default function FavoritesPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [favorites, setFavorites] = useState<Favorite[]>([])
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login')
      return
    }

    if (status === 'authenticated') {
      fetchFavorites()
    }
  }, [status, router])

  const fetchFavorites = async () => {
    try {
      setFetching(true)
      const response = await fetch('/api/favorites')
      if (response.ok) {
        const data = await response.json()
        setFavorites(data)
      }
    } catch (error) {
      console.error('Error fetching favorites:', error)
    } finally {
      setFetching(false)
    }
  }

  const handleAddFavorite = async (songName: string) => {
    setLoading(true)
    try {
      const response = await fetch('/api/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ songName }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to add favorite')
      }

      const newFavorite = await response.json()
      setFavorites([newFavorite, ...favorites])
    } catch (error: any) {
      throw new Error(error.message || 'Failed to add favorite')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteFavorite = async (id: number) => {
    try {
      const response = await fetch(`/api/favorites/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Failed to delete favorite')
      }

      setFavorites(favorites.filter((fav) => fav.id !== id))
    } catch (error) {
      console.error('Error deleting favorite:', error)
    }
  }

  if (status === 'loading' || fetching) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex items-center justify-center">
          <p className="text-gray-600">Loading...</p>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              ♥ My Favorite Songs
            </h1>
            <p className="text-gray-600">
              Save and manage your favorite songs in one place
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8">
            <FavoritesInput onAddFavorite={handleAddFavorite} isLoading={loading} />

            {favorites.length > 0 && (
              <div className="mb-6">
                <p className="text-sm text-gray-600 font-semibold">
                  Total Favorites: {favorites.length}
                </p>
              </div>
            )}

            <FavoritesList
              favorites={favorites}
              onDelete={handleDeleteFavorite}
              isLoading={loading}
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}