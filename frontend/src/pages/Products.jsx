import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("/api/products")
      .then((res) => setProducts(res.data))
      .catch(() => setError("Failed to load products. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  const categories = ["All", ...new Set(products.map((p) => p.category))];
  const filtered = products
    .filter((p) => filter === "All" || p.category === filter)
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  if (loading) return (
    <div className="flex justify-center py-20">
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full" />
    </div>
  );

  if (error) return <div className="text-center py-20 text-red-500">{error}</div>;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="flex flex-col gap-4 mb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">All Products</h2>
          <p className="text-gray-500 text-sm">{filtered.length} products found</p>
        </div>
        <input type="text" placeholder="Search products..." className="border border-gray-200 rounded-lg px-4 py-2.5 w-full sm:w-64 focus:ring-2 focus:ring-indigo-500 outline-none text-base" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 -mx-1 px-1">
        {categories.map((cat) => (
          <motion.button key={cat} whileTap={{ scale: 0.95 }} onClick={() => setFilter(cat)} className={`px-4 py-2 rounded-full text-sm font-medium transition whitespace-nowrap flex-shrink-0 ${filter === cat ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>
            {cat}
          </motion.button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
        {filtered.map((p, i) => <ProductCard key={p._id} product={p} index={i} />)}
      </motion.div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          <p className="text-5xl mb-4">🔍</p>
          <p>No products found.</p>
        </div>
      )}
    </motion.div>
  );
}
