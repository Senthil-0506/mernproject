import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Enter a valid email";
    if (form.password.length < 6) errs.password = "Password must be at least 6 characters";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const { data } = await axios.post("/api/auth/register", form);
      login(data);
      navigate("/");
    } catch (err) {
      setErrors({ submit: err.response?.data?.msg || "Registration failed" });
    }
    setLoading(false);
  };

  const InputErr = ({ field }) => errors[field] ? <p className="text-red-500 text-xs mt-1">{errors[field]}</p> : null;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-md mx-auto px-4">
      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6">Create Account</h2>
      {errors.submit && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">{errors.submit}</div>}
      <form onSubmit={handleSubmit} className="bg-white p-5 sm:p-6 rounded-2xl shadow-md space-y-4">
        <div>
          <input type="text" placeholder="Full Name" className={`w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none text-base ${errors.name ? "border-red-400" : "border-gray-200"}`} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <InputErr field="name" />
        </div>
        <div>
          <input type="email" placeholder="Email" className={`w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none text-base ${errors.email ? "border-red-400" : "border-gray-200"}`} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <InputErr field="email" />
        </div>
        <div>
          <input type="password" placeholder="Password (min 6 characters)" className={`w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none text-base ${errors.password ? "border-red-400" : "border-gray-200"}`} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <InputErr field="password" />
        </div>
        <button disabled={loading} className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:opacity-90 transition disabled:opacity-50">
          {loading ? "Creating Account..." : "Register"}
        </button>
      </form>
      <p className="text-center mt-4 text-gray-600 text-sm">Already have an account? <Link to="/login" className="text-indigo-600 font-medium">Login</Link></p>
    </motion.div>
  );
}
