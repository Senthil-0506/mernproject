const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    name: String,
    price: Number,
    qty: { type: Number, default: 1 },
    image: String,
  }],
  total: { type: Number, required: true },
  shippingAddress: {
    name: String,
    email: String,
    phone: String,
    address: String,
    city: String,
  },
  status: { type: String, default: "Processing", enum: ["Processing", "Shipped", "Delivered"] },
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
