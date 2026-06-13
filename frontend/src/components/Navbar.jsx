import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { count } = useCart();
  const { isAuth, isAdmin, user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4 flex items-center justify-between">
        <Link to="/" className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          ShopZone
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-5">
          <Link to="/products" className="text-gray-700 hover:text-indigo-600 transition font-medium">Products</Link>
          <Link to="/cart" className="relative text-gray-700 hover:text-indigo-600 transition font-medium">
            🛒 Cart
            {count > 0 && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-2 -right-4 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">{count}</motion.span>}
          </Link>
          {isAdmin && <Link to="/admin/add-product" className="text-gray-700 hover:text-indigo-600 transition font-medium">Add Product</Link>}
          {isAuth ? (
            <>
              <Link to="/profile" className="text-gray-700 hover:text-indigo-600 transition font-medium flex items-center gap-1">
                Hi, {user?.name?.split(" ")[0]}
                {isAdmin && <span className="text-[10px] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full font-bold">ADMIN</span>}
              </Link>
              <button onClick={logout} className="text-red-500 hover:text-red-700 font-medium text-sm">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-700 hover:text-indigo-600 transition font-medium">Login</Link>
              <Link to="/register" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:opacity-90 transition font-medium text-sm">Register</Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button onClick={() => setOpen(!open)} className="md:hidden flex flex-col gap-1.5 p-2" aria-label="Menu">
          <motion.span animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} className="w-6 h-0.5 bg-gray-700 block" />
          <motion.span animate={open ? { opacity: 0 } : { opacity: 1 }} className="w-6 h-0.5 bg-gray-700 block" />
          <motion.span animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }} className="w-6 h-0.5 bg-gray-700 block" />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="md:hidden overflow-hidden bg-white border-t border-gray-100">
            <div className="px-4 py-4 space-y-3">
              <Link to="/products" onClick={() => setOpen(false)} className="block text-gray-700 font-medium py-2 border-b border-gray-50">Products</Link>
              <Link to="/cart" onClick={() => setOpen(false)} className="block text-gray-700 font-medium py-2 border-b border-gray-50">
                🛒 Cart {count > 0 && <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full ml-2">{count}</span>}
              </Link>
              {isAdmin && <Link to="/admin/add-product" onClick={() => setOpen(false)} className="block text-gray-700 font-medium py-2 border-b border-gray-50">Add Product ⭐</Link>}
              {isAuth ? (
                <>
                  <Link to="/profile" onClick={() => setOpen(false)} className="block text-gray-700 font-medium py-2 border-b border-gray-50">
                    Profile ({user?.name?.split(" ")[0]}) {isAdmin && <span className="text-[10px] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full font-bold ml-1">ADMIN</span>}
                  </Link>
                  <button onClick={() => { logout(); setOpen(false); }} className="block w-full text-left text-red-500 font-medium py-2">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setOpen(false)} className="block text-gray-700 font-medium py-2 border-b border-gray-50">Login</Link>
                  <Link to="/register" onClick={() => setOpen(false)} className="block w-full text-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2 rounded-lg font-medium mt-2">Register</Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
