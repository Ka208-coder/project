import Header from '@/components/Header'
import Footer from '@/components/Footer'
import HeroSection from '@/components/HeroSection'
import ProductGrid from '@/components/ProductGrid'
import { Product } from '@/lib/types'

export const metadata = {
  title: 'GreenSouq - Premium Organic Plants',
  description: 'Shop premium organic plants and sustainable products',
}

const FEATURED_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Green Peace Fern',
    description: 'Beautiful indoor fern plant',
    originalPrice: 2000,
    currentPrice: 1200,
    discount: 40,
    inStock: true,
    features: ['Low maintenance', 'Air purifying', 'Perfect for offices'],
  },
  {
    id: 2,
    name: 'Monstera Deliciosa',
    description: 'Trendy plant with beautiful leaves',
    originalPrice: 2500,
    currentPrice: 1500,
    discount: 40,
    inStock: true,
    features: ['Grows tall', 'Air purifying', 'Pet safe'],
  },
  {
    id: 3,
    name: 'Snake Plant',
    description: 'Durable and easy to care for',
    originalPrice: 1800,
    currentPrice: 1080,
    discount: 40,
    inStock: true,
    features: ['Very hardy', 'Low water needs', 'Modern look'],
  },
  {
    id: 4,
    name: 'Pothos Golden',
    description: 'Climbing vine with golden leaves',
    originalPrice: 1500,
    currentPrice: 900,
    discount: 40,
    inStock: true,
    features: ['Fast growing', 'Air purifying', 'Cascading beauty'],
  },
]

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <ProductGrid products={FEATURED_PRODUCTS} title="Featured Plants" />
        </section>

        {/* Info Section */}
        <section className="bg-green-50 py-16 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl mb-4">🚚</div>
                <h3 className="font-bold text-lg mb-2">Free Delivery</h3>
                <p className="text-gray-600">On orders above Dhs. 500</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">✓</div>
                <h3 className="font-bold text-lg mb-2">Quality Guarantee</h3>
                <p className="text-gray-600">30-day satisfaction guarantee</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">💚</div>
                <h3 className="font-bold text-lg mb-2">100% Organic</h3>
                <p className="text-gray-600">All products are pesticide-free</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}