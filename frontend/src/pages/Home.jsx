import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <motion.div exit={{ opacity: 0 }}>
      {/* Hero */}
      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="text-center py-16 sm:py-24 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-2xl sm:rounded-3xl mb-10 relative overflow-hidden px-4">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }} className="absolute top-10 right-10 w-32 sm:w-40 h-32 sm:h-40 bg-purple-200/30 rounded-full blur-2xl" />
        <motion.div animate={{ rotate: -360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} className="absolute bottom-10 left-10 w-24 sm:w-32 h-24 sm:h-32 bg-indigo-200/30 rounded-full blur-2xl" />

        <motion.h1 initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 80 }} className="text-4xl sm:text-5xl md:text-7xl font-bold text-gray-900 mb-4 relative">
          Welcome to <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">ShopZone</span>
        </motion.h1>
        <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="text-gray-600 text-base sm:text-lg mb-8 max-w-xl mx-auto relative">
          Discover premium products at unbeatable prices. Free shipping on all orders!
        </motion.p>
        <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.6, type: "spring" }}>
          <Link to="/products" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 sm:px-10 py-3 sm:py-4 rounded-xl text-base sm:text-lg hover:opacity-90 transition shadow-lg shadow-indigo-200 inline-block font-medium">
            Shop Now →
          </Link>
        </motion.div>
      </motion.section>

      {/* Features */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-10">
        {[
          { icon: "🚚", title: "Free Shipping", desc: "On all orders above ₹499" },
          { icon: "🔄", title: "Easy Returns", desc: "30-day hassle-free returns" },
          { icon: "🔒", title: "Secure Payment", desc: "100% secure checkout" },
        ].map((f, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 + i * 0.15, type: "spring" }} whileHover={{ y: -5 }} className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm text-center">
            <motion.p animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }} className="text-4xl sm:text-5xl mb-3">{f.icon}</motion.p>
            <h3 className="font-bold text-gray-800 text-base sm:text-lg">{f.title}</h3>
            <p className="text-gray-500 text-sm mt-1">{f.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Sale Banner */}
      <motion.section initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2, type: "spring" }} className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl sm:rounded-3xl p-6 sm:p-10 text-white text-center relative overflow-hidden">
        <motion.div animate={{ x: [0, 100, 0] }} transition={{ duration: 8, repeat: Infinity }} className="absolute top-0 left-0 w-full h-full bg-white/5 rounded-full blur-3xl" />
        <h2 className="text-2xl sm:text-4xl font-bold mb-2 relative">🔥 Summer Sale — Up to 50% Off!</h2>
        <p className="text-indigo-100 mb-4 sm:mb-6 relative text-sm sm:text-base">Limited time offer on electronics & accessories</p>
        <Link to="/products" className="inline-block bg-white text-indigo-600 px-6 sm:px-8 py-2 sm:py-3 rounded-xl font-bold hover:bg-gray-100 transition shadow-lg relative">
          Browse Deals
        </Link>
      </motion.section>

      {/* Categories */}
      <section className="mt-10">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 text-center">Shop by Category</h2>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 sm:gap-4">
          {["Electronics", "Fashion", "Accessories", "Home", "Fitness"].map((cat, i) => (
            <motion.div key={cat} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.4 + i * 0.1 }} whileHover={{ scale: 1.05 }}>
              <Link to="/products" className="block bg-white p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-sm text-center hover:shadow-md transition">
                <p className="text-2xl sm:text-3xl mb-1 sm:mb-2">{["💻", "👕", "🕶️", "🏠", "💪"][i]}</p>
                <p className="font-medium text-gray-700 text-xs sm:text-sm">{cat}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
