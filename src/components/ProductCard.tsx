'use client'

import Link from 'next/link'
import { Product } from '@/lib/types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const discountPercent = Math.round(
    ((product.originalPrice - product.currentPrice) / product.originalPrice) * 100
  )

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
      {/* Image Container */}
      <div className="relative bg-gradient-to-br from-green-100 to-green-200 h-48 flex items-center justify-center overflow-hidden">
        <div className="group-hover:scale-110 transition-transform duration-300 text-center">
          <span className="text-5xl">🌿</span>
          <p className="text-gray-600 text-sm mt-2 font-semibold">{product.name}</p>
        </div>
        {discountPercent > 0 && (
          <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
            -{discountPercent}%
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2 h-14">
          {product.name}
        </h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {product.description}
        </p>

        {/* Pricing */}
        <div className="flex gap-2 mb-4 items-center">
          <span className="text-sm line-through text-gray-500">
            Dhs. {product.originalPrice.toFixed(2)}
          </span>
          <span className="text-lg font-bold text-green-700">
            Dhs. {product.currentPrice.toFixed(2)}
          </span>
        </div>

        {/* Stock Status */}
        <div className="mb-4">
          <p className={`text-sm font-semibold ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
            {product.inStock ? '✓ In Stock' : '✕ Out of Stock'}
          </p>
        </div>

        {/* Button */}
        <Link
          href={`/products/${product.id}`}
          className="block w-full bg-green-700 text-white py-2 rounded-lg text-center hover:bg-green-800 transition font-semibold"
        >
          View Details
        </Link>
      </div>
    </div>
  )
}