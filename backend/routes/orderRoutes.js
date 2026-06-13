const router = require("express").Router();
const Order = require("../models/Order");
const auth = require("../middleware/auth");

// Create order
router.post("/", auth, async (req, res) => {
  try {
    const { items, total, shippingAddress } = req.body;
    const order = await Order.create({
      user: req.user.id,
      items,
      total,
      shippingAddress,
    });
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
});

// Get user orders
router.get("/mine", auth, async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).populate("items.product").sort({ createdAt: -1 });
  res.json(orders);
});

module.exports = router;
