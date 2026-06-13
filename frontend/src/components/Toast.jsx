import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "../context/CartContext";

export default function Toast() {
  const { toast } = useCart();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-6 right-6 bg-gray-900 text-white px-5 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-2"
        >
          <span className="text-green-400">✓</span> {toast}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
