import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProductGrid from '@/components/ProductGrid'
import { Product } from '@/lib/types'

export const metadata = {
  title: 'All Products - GreenSouq',
  description: 'Browse all our premium plants and products',
}

const ALL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Green Peace Fern',
    description: 'Beautiful indoor fern plant',
    originalPrice: 2000,
    currentPrice: 1200,
    discount: 40,
    inStock: true,
    features: ['Low maintenance', 'Air purifying'],
  },
  {
    id: 2,
    name: 'Monstera Deliciosa',
    description: 'Trendy plant with beautiful leaves',
    originalPrice: 2500,
    currentPrice: 1500,
    discount: 40,
    inStock: true,
    features: ['Grows tall', 'Air purifying'],
  },
  {
    id: 3,
    name: 'Snake Plant',
    description: 'Durable and easy to care for',
    originalPrice: 1800,
    currentPrice: 1080,
    discount: 40,
    inStock: true,
    features: ['Very hardy', 'Low water needs'],
  },
  {
    id: 4,
    name: 'Pothos Golden',
    description: 'Climbing vine with golden leaves',
    originalPrice: 1500,
    currentPrice: 900,
    discount: 40,
    inStock: true,
    features: ['Fast growing', 'Air purifying'],
  },
  {
    id: 5,
    name: 'Rubber Plant',
    description: 'Bold and statement-making',
    originalPrice: 3000,
    currentPrice: 1800,
    discount: 40,
    inStock: true,
    features: ['Dramatic look', 'Easy care'],
  },
  {
    id: 6,
    name: 'Boston Fern',
    description: 'Lush and full foliage',
    originalPrice: 2200,
    currentPrice: 1320,
    discount: 40,
    inStock: false,
    features: ['Humid lover', 'Air purifying'],
  },
  {
    id: 7,
    name: 'Spider Plant',
    description: 'Easy to grow and propagate',
    originalPrice: 1200,
    currentPrice: 720,
    discount: 40,
    inStock: true,
    features: ['Beginner friendly', 'Fast growing'],
  },
  {
    id: 8,
    name: 'Bamboo Palm',
    description: 'Tropical vibes for your home',
    originalPrice: 2800,
    currentPrice: 1680,
    discount: 40,
    inStock: true,
    features: ['Tall and elegant', 'Tropical feel'],
  },
]

export default function ProductsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">All Products</h1>
            <p className="text-gray-600">
              Discover our complete collection of premium plants and products
            </p>
          </div>

          <ProductGrid products={ALL_PRODUCTS} />
        </div>
      </main>
      <Footer />
    </>
  )
}