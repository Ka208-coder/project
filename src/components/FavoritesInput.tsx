'use client'

import { useState } from 'react'

interface FavoritesInputProps {
  onAddFavorite: (songName: string) => Promise<void>
  isLoading: boolean
}

export default function FavoritesInput({
  onAddFavorite,
  isLoading,
}: FavoritesInputProps) {
  const [songName, setSongName] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!songName.trim()) {
      setError('Please enter a song name')
      return
    }

    try {
      await onAddFavorite(songName)
      setSongName('')
    } catch (err: any) {
      setError(err.message || 'Failed to add favorite')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      <div className="flex gap-2">
        <input
          type="text"
          value={songName}
          onChange={(e) => setSongName(e.target.value)}
          placeholder="Enter song name..."
          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800 transition font-semibold disabled:bg-gray-400"
        >
          {isLoading ? 'Adding...' : 'Add Song'}
        </button>
      </div>
      {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
    </form>
  )
}