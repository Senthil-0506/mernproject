export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-12 sm:mt-16">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
        <div>
          <h3 className="text-white text-xl font-bold mb-2 sm:mb-3">ShopZone</h3>
          <p className="text-sm">Your one-stop shop for premium products at unbeatable prices.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2 sm:mb-3">Quick Links</h4>
          <ul className="space-y-1.5 text-sm">
            <li><a href="/products" className="hover:text-white transition">Products</a></li>
            <li><a href="/cart" className="hover:text-white transition">Cart</a></li>
            <li><a href="/profile" className="hover:text-white transition">Account</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2 sm:mb-3">Contact</h4>
          <ul className="space-y-1.5 text-sm">
            <li>support@shopzone.com</li>
            <li>+91 XXXXX XXXXX</li>
            <li>Chennai, India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 py-4 text-center text-xs sm:text-sm">
        © 2026 ShopZone. All rights reserved.
      </div>
    </footer>
  );
}
