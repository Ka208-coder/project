import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-green-50 via-green-100 to-emerald-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Welcome to <span className="text-green-700">GreenSouq</span>
            </h1>
            <p className="text-xl text-gray-600 mb-4">
              Discover premium organic plants and sustainable products for your home.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Fresh, carefully selected, and delivered with care to your doorstep.
            </p>
            <div className="flex gap-4">
              <Link
                href="/products"
                className="bg-green-700 text-white px-8 py-3 rounded-lg hover:bg-green-800 transition font-semibold inline-block"
              >
                Shop Now →
              </Link>
              <Link
                href="#about"
                className="border-2 border-green-700 text-green-700 px-8 py-3 rounded-lg hover:bg-green-50 transition font-semibold inline-block"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="bg-green-200 rounded-lg h-96 flex items-center justify-center">
            <div className="text-center">
              <span className="text-6xl">🌱</span>
              <p className="text-gray-600 mt-4">Premium Plant Collection</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}