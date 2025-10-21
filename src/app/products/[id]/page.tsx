
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProductDetails from '@/components/ProductDetails'
import { Product } from '@/lib/types'
import Link from 'next/link'

const PRODUCTS: Record<number, Product> = {
  1: {
    id: 1,
    name: 'Green Peace Fern',
    description: 'A beautiful indoor fern plant that brings freshness to any space.',
    originalPrice: 2000,
    currentPrice: 1200,
    discount: 40,
    inStock: true,
    features: [
      'Organic and pesticide-free',
      'Premium quality packaging',
      'Free delivery on orders above Dhs. 500',
      '30-day satisfaction guarantee',
      'Low maintenance care required',
      'Perfect for indoor environments',
    ],
  },
  2: {
    id: 2,
    name: 'Monstera Deliciosa',
    description: 'A trendy plant with beautiful split leaves that makes a statement.',
    originalPrice: 2500,
    currentPrice: 1500,
    discount: 40,
    inStock: true,
    features: [
      'Grows tall and impressive',
      'Air purifying qualities',
      'Pet-safe plant',
      'Modern aesthetic',
      'Thrives in bright indirect light',
      'Requires moderate watering',
    ],
  },
  3: {
    id: 3,
    name: 'Snake Plant',
    description: 'A durable and easy-to-care-for succulent with striking appearance.',
    originalPrice: 1800,
    currentPrice: 1080,
    discount: 40,
    inStock: true,
    features: [
      'Very hardy and forgiving',
      'Requires minimal watering',
      'Modern sculptural look',
      'Excellent air purifier',
      'Works in any light condition',
      'Perfect for busy people',
    ],
  },
  4: {
    id: 4,
    name: 'Pothos Golden',
    description: 'A climbing vine with beautiful golden leaves for decorative appeal.',
    originalPrice: 1500,
    currentPrice: 900,
    discount: 40,
    inStock: true,
    features: [
      'Fast-growing vine',
      'Excellent air purifier',
      'Cascading beauty for shelves',
      'Low light tolerant',
      'Rarely needs repotting',
      'Perfect for beginners',
    ],
  },
}

export const generateMetadata = ({ params }: { params: { id: string } }) => {
  const product = PRODUCTS[parseInt(params.id)]
  return {
    title: `${product?.name} - GreenSouq`,
    description: product?.description || 'Product details',
  }
}

export default function ProductDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const productId = parseInt(params.id)
  const product = PRODUCTS[productId]

  if (!product) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Product Not Found
            </h1>
            <Link href="/products" className="text-green-700 hover:underline">
              Back to Products
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Link href="/products" className="text-green-700 hover:text-green-800">
              ← Back to Products
            </Link>
          </div>

          {/* Product Details Component */}
          <ProductDetails product={product} />

          {/* Related Products Section */}
          <div className="mt-20 pt-12 border-t">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              About This Product
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-lg mb-4 text-gray-900">
                  Quality Assurance
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Our plants are carefully selected from trusted farms and undergo
                  rigorous quality checks to ensure they arrive in perfect condition.
                  Each plant is individually inspected and packaged with care.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-4 text-gray-900">
                  Shipping & Care
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  We provide free delivery for orders above Dhs. 500. Each plant
                  comes with care instructions. Our customer service team is always
                  ready to help you maintain your new plant.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}