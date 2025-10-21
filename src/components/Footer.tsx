export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">About Us</h3>
            <p className="text-sm leading-relaxed">
              GreenSouq provides premium organic plants and sustainable products for your home and office.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/products" className="hover:text-green-400">Products</a></li>
              <li><a href="/about" className="hover:text-green-400">About</a></li>
              <li><a href="/contact" className="hover:text-green-400">Contact</a></li>
              <li><a href="/privacy" className="hover:text-green-400">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Customer Service</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-green-400">Help Center</a></li>
              <li><a href="#" className="hover:text-green-400">Track Order</a></li>
              <li><a href="#" className="hover:text-green-400">Returns</a></li>
              <li><a href="#" className="hover:text-green-400">FAQ</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contact Us</h3>
            <p className="text-sm mb-2">📧 info@greensouq.ae</p>
            <p className="text-sm mb-2">📞 +971 4 123 4567</p>
            <p className="text-sm">📍 Dubai, UAE</p>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-sm">
            &copy; 2024 GreenSouq. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}