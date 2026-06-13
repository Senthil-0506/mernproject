import { useCart } from "../context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, updateQty, total, clearCart } = useCart();

  if (cart.length === 0)
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-20 px-4">
        <motion.p animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="text-6xl mb-4">🛒</motion.p>
        <h2 className="text-xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-4">Looks like you haven't added anything yet</p>
        <Link to="/products" className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition inline-block">Start Shopping</Link>
      </motion.div>
    );

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">Shopping Cart ({cart.length})</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="lg:col-span-2 space-y-3">
          <AnimatePresence>
            {cart.map((item, i) => (
              <motion.div key={item._id} layout initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }} transition={{ delay: i * 0.05 }} className="bg-white p-3 sm:p-4 rounded-xl shadow-sm">
                {/* Mobile: stacked layout */}
                <div className="flex gap-3">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold text-gray-800 text-sm sm:text-base truncate pr-2">{item.name}</h3>
                      <motion.button whileTap={{ scale: 0.8 }} onClick={() => removeFromCart(item._id)} className="text-red-400 hover:text-red-600 text-base flex-shrink-0">✕</motion.button>
                    </div>
                    <p className="text-indigo-600 font-bold text-sm sm:text-base mt-1">₹{item.price}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <motion.button whileTap={{ scale: 0.8 }} onClick={() => updateQty(item._id, item.qty - 1)} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-sm">-</motion.button>
                        <span className="w-6 text-center font-medium text-sm">{item.qty}</span>
                        <motion.button whileTap={{ scale: 0.8 }} onClick={() => updateQty(item._id, item.qty + 1)} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-sm">+</motion.button>
                      </div>
                      <p className="font-bold text-gray-800 text-sm sm:text-base">₹{item.price * item.qty}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Order Summary */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm h-fit lg:sticky lg:top-24">
          <h3 className="text-lg font-bold mb-4">Order Summary</h3>
          <div className="space-y-3 text-gray-600 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>₹{total}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span className="text-green-600 font-medium">Free</span></div>
            <div className="flex justify-between"><span>Tax (5%)</span><span>₹{Math.round(total * 0.05)}</span></div>
          </div>
          <div className="border-t mt-4 pt-4 flex justify-between font-bold text-lg">
            <span>Total</span><span className="text-indigo-600">₹{total + Math.round(total * 0.05)}</span>
          </div>
          <Link to="/checkout">
            <motion.button whileTap={{ scale: 0.97 }} className="w-full mt-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:opacity-90 transition">
              Proceed to Checkout →
            </motion.button>
          </Link>
          <button onClick={clearCart} className="w-full mt-2 text-red-500 hover:text-red-700 text-sm transition">Clear Cart</button>
        </motion.div>
      </div>
    </motion.div>
  );
}
