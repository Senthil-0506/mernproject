import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product, index }) {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, type: "spring", stiffness: 100 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl sm:rounded-2xl shadow-sm overflow-hidden group"
    >
      <Link to={`/product/${product._id}`}>
        <div className="overflow-hidden relative">
          <img src={product.image || "https://via.placeholder.com/300x200"} alt={product.name} className="w-full h-36 sm:h-52 object-cover group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </Link>
      <div className="p-3 sm:p-4">
        <span className="text-[10px] sm:text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 sm:py-1 rounded-full font-medium">{product.category}</span>
        <h3 className="font-semibold text-sm sm:text-lg text-gray-800 mt-1.5 sm:mt-2 line-clamp-1">{product.name}</h3>
        <p className="text-gray-500 text-xs sm:text-sm mt-1 line-clamp-1 hidden sm:block">{product.description}</p>
        <div className="flex items-center justify-between mt-2 sm:mt-4">
          <p className="text-indigo-600 font-bold text-base sm:text-xl">₹{product.price}</p>
          <motion.button whileTap={{ scale: 0.9 }} onClick={() => addToCart(product)} className="bg-indigo-600 text-white px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm hover:bg-indigo-700 transition font-medium">
            + Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
