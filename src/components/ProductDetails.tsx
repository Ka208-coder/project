'use client'

import { useState } from 'react'
import { Product } from '@/lib/types'
import { useSession } from 'next-auth/react'

interface ProductDetailsProps {
  product: Product
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const { data: session } = useSession()
  const [quantity, setQuantity] = useState(1)
  const [addedToFavorites, setAddedToFavorites] = useState(false)

  const handleAddToCart = () => {
    alert(`Added ${quantity} item(s) to cart`)
  }

  const handleAddToFavorites = async () => {
    if (!session) {
      alert('Please login to add favorites')
      return
    }

    try {
      const response = await fetch('/api/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ songName: product.name }),
      })

      if (response.ok) {
        setAddedToFavorites(true)
        setTimeout(() => setAddedToFavorites(false), 2000)
      }
    } catch (error) {
      console.error('Error adding to favorites:', error)
    }
  }

  const discountPercent = Math.round(
    ((product.originalPrice - product.currentPrice) / product.originalPrice) * 100
  )

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      {/* Product Image */}
      <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-lg h-96 md:h-full flex items-center justify-center">
        <div className="text-center">
          <span className="text-8xl">🌿</span>
          <p className="text-gray-600 mt-4 font-semibold">{product.name}</p>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-col justify-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
        
        <p className="text-gray-600 text-lg mb-6 leading-relaxed">
          {product.description}
        </p>

        {/* Pricing */}
        <div className="mb-8 pb-8 border-b">
          <div className="flex gap-4 items-center mb-4">
            <span className="text-3xl line-through text-gray-500">
              Dhs. {product.originalPrice.toFixed(2)}
            </span>
            <span className="text-4xl font-bold text-green-700">
              Dhs. {product.currentPrice.toFixed(2)}
            </span>
            <span className="bg-red-100 text-red-700 px-4 py-2 rounded-lg font-bold">
              -{discountPercent}%
            </span>
          </div>
          <p className={`text-lg font-semibold ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
            {product.inStock ? '✓ In Stock' : '✕ Out of Stock'}
          </p>
        </div>

        {/* Features */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Features & Benefits</h3>
          <ul className="space-y-3">
            {product.features.map((feature, index) => (
              <li key={index} className="flex items-center gap-3 text-gray-700">
                <span className="text-green-600 font-bold">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Quantity Selector */}
        <div className="mb-8">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Quantity
          </label>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-100"
            >
              −
            </button>
            <span className="text-lg font-semibold w-8 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-100"
            >
              +
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="flex-1 bg-green-700 text-white py-3 rounded-lg hover:bg-green-800 transition font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
          <button
            onClick={handleAddToFavorites}
            className={`flex-1 border-2 transition font-semibold rounded-lg ${
              addedToFavorites
                ? 'border-red-600 text-red-600 bg-red-50'
                : 'border-green-700 text-green-700 hover:bg-green-50'
            }`}
          >
            {addedToFavorites ? '♥ Added to Favorites' : '♡ Add to Favorites'}
          </button>
        </div>
      </div>
    </div>
  )
}