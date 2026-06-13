import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, token, isAuth, isAdmin, logout } = useAuth();
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuth) return;
    axios.get("/api/orders/mine", { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => setOrders(res.data))
      .catch(() => {});
  }, [isAuth, token]);

  if (!isAuth)
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 px-4">
        <p className="text-6xl mb-4">👤</p>
        <h2 className="text-xl font-bold text-gray-700 mb-2">Please login to view profile</h2>
        <Link to="/login" className="text-indigo-600 hover:underline font-medium">Go to Login →</Link>
      </motion.div>
    );

  const statusColor = { Delivered: "bg-green-100 text-green-700", Shipped: "bg-blue-100 text-blue-700", Processing: "bg-yellow-100 text-yellow-700" };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      {/* User Info */}
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 sm:p-8 text-white mb-8">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white/20 rounded-full flex items-center justify-center text-xl sm:text-2xl font-bold flex-shrink-0">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl sm:text-2xl font-bold">{user.name}</h2>
              {isAdmin && <span className="text-xs bg-amber-400 text-amber-900 px-2 py-0.5 rounded-full font-bold">ADMIN</span>}
            </div>
            <p className="text-indigo-200 text-sm sm:text-base truncate">{user.email}</p>
            <p className="text-indigo-200 text-xs mt-0.5">{isAdmin ? "Administrator" : "Customer"}</p>
          </div>
        </div>
        <button onClick={() => { logout(); navigate("/"); }} className="mt-4 bg-white/20 px-4 py-2 rounded-lg text-sm hover:bg-white/30 transition">
          Logout
        </button>
      </motion.div>

      {/* Orders */}
      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">My Orders ({orders.length})</h3>
      {orders.length === 0 ? (
        <div className="text-center py-10 bg-white rounded-2xl">
          <p className="text-5xl mb-3">📦</p>
          <p className="text-gray-500">No orders yet</p>
          <Link to="/products" className="text-indigo-600 hover:underline font-medium mt-2 inline-block">Start Shopping →</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order, i) => (
            <motion.div key={order._id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="bg-white p-4 sm:p-5 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-gray-800 text-sm sm:text-base">Order #{order._id.slice(-8).toUpperCase()}</p>
                  <p className="text-xs sm:text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()} · {order.items.length} items</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-1 rounded-full ${statusColor[order.status] || "bg-gray-100 text-gray-700"}`}>{order.status}</span>
                  <p className="font-bold text-indigo-600">₹{order.total}</p>
                </div>
              </div>
              <div className="flex gap-2 mt-3 overflow-x-auto">
                {order.items.map((item, j) => (
                  <img key={j} src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
