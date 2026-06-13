import { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import axios from "axios";

export default function AddProduct() {
  const { isAuth, isAdmin, token } = useAuth();
  const [form, setForm] = useState({ name: "", price: "", description: "", image: "", category: "", stock: "" });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  if (!isAuth)
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 px-4">
        <p className="text-6xl mb-4">🔒</p>
        <h2 className="text-xl font-bold text-gray-700 mb-2">Please login first</h2>
        <Link to="/login" className="text-indigo-600 hover:underline font-medium">Go to Login →</Link>
      </motion.div>
    );

  if (!isAdmin)
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 px-4">
        <p className="text-6xl mb-4">🚫</p>
        <h2 className="text-xl font-bold text-gray-700 mb-2">Admin Access Only</h2>
        <p className="text-gray-500">You don't have permission to add products.</p>
        <Link to="/products" className="text-indigo-600 hover:underline font-medium mt-2 inline-block">Browse Products →</Link>
      </motion.div>
    );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.price || !form.category || !form.stock) {
      setError("Fill all required fields");
      return;
    }
    try {
      await axios.post("/api/products", { ...form, price: +form.price, stock: +form.stock }, { headers: { Authorization: `Bearer ${token}` } });
      setSuccess(true);
      setForm({ name: "", price: "", description: "", image: "", category: "", stock: "" });
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.response?.data?.msg || "Failed to add product");
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-xl mx-auto px-0">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Add New Product</h2>
      {success && <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-green-50 text-green-700 p-3 rounded-lg mb-4 text-sm font-medium">✓ Product added successfully!</motion.div>}
      {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">{error}</div>}
      <form onSubmit={handleSubmit} className="bg-white p-4 sm:p-6 rounded-2xl shadow-md space-y-4">
        <input type="text" placeholder="Product Name *" className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none text-base" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <div className="grid grid-cols-2 gap-3">
          <input type="number" placeholder="Price (₹) *" className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none text-base" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          <input type="number" placeholder="Stock *" className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none text-base" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
        </div>
        <input type="text" placeholder="Image URL" className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none text-base" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
        <select className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none text-base bg-white" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
          <option value="">Select Category *</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Accessories">Accessories</option>
          <option value="Home">Home</option>
          <option value="Fitness">Fitness</option>
        </select>
        <textarea placeholder="Description" rows={3} className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none text-base resize-none" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:opacity-90 transition">Add Product</button>
      </form>
    </motion.div>
  );
}
