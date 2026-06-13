const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const Product = require("./models/Product");
const User = require("./models/User");

dotenv.config();

const products = [
  { name: "Wireless Headphones", price: 2499, description: "Premium noise-cancelling wireless headphones with 30hr battery life and deep bass", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", category: "Electronics", stock: 25 },
  { name: "Smart Watch Pro", price: 4999, description: "Fitness tracker with heart rate monitor, GPS, and AMOLED display", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400", category: "Electronics", stock: 15 },
  { name: "Running Shoes", price: 3299, description: "Lightweight breathable running shoes with cushioned sole for marathon runners", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", category: "Fashion", stock: 40 },
  { name: "Backpack Urban", price: 1899, description: "Water-resistant laptop backpack with USB charging port and anti-theft design", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400", category: "Accessories", stock: 30 },
  { name: "Bluetooth Speaker", price: 1599, description: "Portable waterproof speaker with deep bass and 12hr playtime", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400", category: "Electronics", stock: 20 },
  { name: "Sunglasses Classic", price: 999, description: "UV400 polarized sunglasses with metal frame and scratch-resistant lens", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400", category: "Accessories", stock: 50 },
  { name: "Leather Wallet", price: 799, description: "Genuine leather bifold wallet with RFID blocking technology", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400", category: "Accessories", stock: 35 },
  { name: "Desk Lamp LED", price: 1299, description: "Adjustable LED desk lamp with 3 color modes and touch control", image: "https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=400", category: "Home", stock: 18 },
  { name: "Mechanical Keyboard", price: 3499, description: "RGB mechanical gaming keyboard with Cherry MX switches and aluminum body", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400", category: "Electronics", stock: 12 },
  { name: "Yoga Mat Premium", price: 1199, description: "Non-slip eco-friendly yoga mat with alignment marks and carry strap", image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400", category: "Fitness", stock: 45 },
  { name: "Coffee Maker", price: 2799, description: "Programmable drip coffee maker with thermal carafe and brew strength control", image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400", category: "Home", stock: 10 },
  { name: "Wireless Mouse", price: 899, description: "Ergonomic wireless mouse with silent click and 6 programmable buttons", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400", category: "Electronics", stock: 60 },
  { name: "Denim Jacket", price: 2199, description: "Classic vintage washed denim jacket with button closure and chest pockets", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400", category: "Fashion", stock: 22 },
  { name: "Plant Pot Ceramic", price: 599, description: "Minimalist ceramic plant pot with drainage hole and bamboo saucer", image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400", category: "Home", stock: 70 },
  { name: "Fitness Dumbbells", price: 1899, description: "Adjustable dumbbells set 5-25kg with anti-slip grip coating", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400", category: "Fitness", stock: 16 },
  { name: "Canvas Sneakers", price: 1499, description: "Casual canvas sneakers with vulcanized sole available in multiple colors", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400", category: "Fashion", stock: 55 },
];

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  // Seed products
  await Product.deleteMany();
  await Product.insertMany(products);

  // Create admin user
  const adminExists = await User.findOne({ email: "admin@shopzone.com" });
  if (!adminExists) {
    const hash = await bcrypt.hash("admin123", 10);
    await User.create({ name: "Admin", email: "admin@shopzone.com", password: hash, isAdmin: true });
    console.log("Admin user created: admin@shopzone.com / admin123");
  } else {
    console.log("Admin user already exists");
  }

  console.log(`Database seeded with ${products.length} products!`);
  process.exit();
};

seed();
