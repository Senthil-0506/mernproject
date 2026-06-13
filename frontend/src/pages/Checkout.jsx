import { useState } from "react";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

export default function Checkout() {
  const { cart, total, forceCleart } = useCart();
  const { token, isAuth } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", address: "", city: "", phone: "" });
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "" });
  const [errors, setErrors] = useState({});
  const [placing, setPlacing] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isAuth)
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 px-4">
        <p className="text-6xl mb-4">🔒</p>
        <h2 className="text-xl font-bold text-gray-700 mb-2">Please login to checkout</h2>
        <Link to="/login" className="text-indigo-600 hover:underline font-medium">Go to Login →</Link>
      </motion.div>
    );

  if (cart.length === 0 && !success)
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 px-4">
        <p className="text-6xl mb-4">🛒</p>
        <p className="text-gray-600">Your cart is empty.</p>
        <Link to="/products" className="text-indigo-600 hover:underline font-medium mt-2 inline-block">Shop Now</Link>
      </motion.div>
    );

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Valid email required";
    if (!/^\d{10}$/.test(form.phone.replace(/\s/g, ""))) errs.phone = "Enter 10-digit phone number";
    if (!form.address.trim()) errs.address = "Address is required";
    if (!form.city.trim()) errs.city = "City is required";
    if (!/^\d{16}$/.test(card.number.replace(/\s/g, ""))) errs.cardNumber = "Enter 16-digit card number";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(card.expiry)) errs.expiry = "Format: MM/YY";
    if (!/^\d{3}$/.test(card.cvv)) errs.cvv = "Enter 3-digit CVV";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setPlacing(true);
    try {
      await axios.post("/api/orders", {
        items: cart.map((item) => ({ product: item._id, name: item.name, price: item.price, qty: item.qty, image: item.image })),
        total: total + Math.round(total * 0.05),
        shippingAddress: form,
      }, { headers: { Authorization: `Bearer ${token}` } });
      setSuccess(true);
      forceCleart();
      setTimeout(() => navigate("/profile"), 3000);
    } catch (err) {
      setErrors({ submit: err.response?.data?.msg || "Order failed. Please try again." });
    }
    setPlacing(false);
  };

  if (success)
    return (
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-20 px-4">
        <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ repeat: 2, duration: 0.5 }} className="text-7xl mb-4">🎉</motion.div>
        <h2 className="text-2xl sm:text-3xl font-bold text-green-600 mb-2">Order Placed!</h2>
        <p className="text-gray-600">Thank you! Redirecting to your orders...</p>
      </motion.div>
    );

  const InputErr = ({ field }) => errors[field] ? <p className="text-red-500 text-xs mt-1">{errors[field]}</p> : null;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="px-0">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Checkout</h2>
      {errors.submit && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">{errors.submit}</div>}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form onSubmit={handleSubmit} className="lg:col-span-2 bg-white p-4 sm:p-6 rounded-2xl shadow-sm space-y-4">
          <h3 className="font-bold text-lg text-gray-800">Shipping Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <input type="text" placeholder="Full Name" className={`w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none text-base ${errors.name ? "border-red-400" : "border-gray-200"}`} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <InputErr field="name" />
            </div>
            <div>
              <input type="email" placeholder="Email" className={`w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none text-base ${errors.email ? "border-red-400" : "border-gray-200"}`} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <InputErr field="email" />
            </div>
          </div>
          <div>
            <input type="tel" placeholder="Phone (10 digits)" className={`w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none text-base ${errors.phone ? "border-red-400" : "border-gray-200"}`} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/[^\d]/g, "").slice(0, 10) })} />
            <InputErr field="phone" />
          </div>
          <div>
            <input type="text" placeholder="Street Address" className={`w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none text-base ${errors.address ? "border-red-400" : "border-gray-200"}`} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
            <InputErr field="address" />
          </div>
          <div>
            <input type="text" placeholder="City" className={`w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none text-base ${errors.city ? "border-red-400" : "border-gray-200"}`} value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
            <InputErr field="city" />
          </div>

          <h3 className="font-bold text-lg text-gray-800 pt-4">Payment Details</h3>
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-xl border border-indigo-100 space-y-3">
            <div>
              <input type="text" placeholder="Card Number (16 digits)" className={`w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none text-base ${errors.cardNumber ? "border-red-400" : "border-gray-200"}`} value={card.number} onChange={(e) => setCard({ ...card, number: e.target.value.replace(/[^\d]/g, "").slice(0, 16) })} />
              <InputErr field="cardNumber" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <input type="text" placeholder="MM/YY" className={`w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none text-base ${errors.expiry ? "border-red-400" : "border-gray-200"}`} value={card.expiry} onChange={(e) => {
                  let val = e.target.value.replace(/[^\d/]/g, "");
                  if (val.length === 2 && !val.includes("/") && card.expiry.length < val.length) val += "/";
                  setCard({ ...card, expiry: val.slice(0, 5) });
                }} />
                <InputErr field="expiry" />
              </div>
              <div>
                <input type="password" placeholder="CVV" className={`w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none text-base ${errors.cvv ? "border-red-400" : "border-gray-200"}`} value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/[^\d]/g, "").slice(0, 3) })} />
                <InputErr field="cvv" />
              </div>
            </div>
          </div>

          <motion.button whileTap={{ scale: 0.97 }} disabled={placing} type="submit" className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:opacity-90 transition disabled:opacity-50 text-base mt-2">
            {placing ? "Placing Order..." : `Pay ₹${total + Math.round(total * 0.05)}`}
          </motion.button>
        </form>

        {/* Order Summary */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm h-fit lg:sticky lg:top-24">
          <h3 className="font-bold text-lg mb-4">Order Summary</h3>
          <div className="space-y-3 max-h-48 overflow-y-auto">
            {cart.map((item) => (
              <div key={item._id} className="flex items-center gap-3">
                <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{item.name}</p>
                  <p className="text-xs text-gray-500">Qty: {item.qty}</p>
                </div>
                <p className="text-sm font-bold flex-shrink-0">₹{item.price * item.qty}</p>
              </div>
            ))}
          </div>
          <div className="border-t mt-4 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>₹{total}</span></div>
            <div className="flex justify-between text-gray-600"><span>Tax (5%)</span><span>₹{Math.round(total * 0.05)}</span></div>
            <div className="flex justify-between text-gray-600"><span>Shipping</span><span className="text-green-600">Free</span></div>
            <div className="flex justify-between font-bold text-base border-t pt-2"><span>Total</span><span className="text-indigo-600">₹{total + Math.round(total * 0.05)}</span></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
