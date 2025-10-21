'use client'

import { Favorite } from '@/lib/types'

interface FavoritesListProps {
  favorites: Favorite[]
  onDelete: (id: number) => Promise<void>
  isLoading: boolean
}

export default function FavoritesList({
  favorites,
  onDelete,
  isLoading,
}: FavoritesListProps) {
  if (favorites.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg">
        <span className="text-5xl mb-4 block">♡</span>
        <p className="text-gray-600 text-lg">No favorite songs yet</p>
        <p className="text-gray-500">Add your favorite songs to get started!</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {favorites.map((favorite) => (
        <div
          key={favorite.id}
          className="flex items-center justify-between bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition"
        >
          <div className="flex items-center gap-4 flex-1">
            <span className="text-2xl text-red-500">♥</span>
            <div>
              <h3 className="font-semibold text-gray-900">{favorite.songName}</h3>
              <p className="text-sm text-gray-500">
                Added {new Date(favorite.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
          <button
            onClick={() => onDelete(favorite.id)}
            disabled={isLoading}
            className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition font-semibold disabled:bg-gray-200 disabled:text-gray-500"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  )
}