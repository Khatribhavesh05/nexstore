require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');
const Cart = require('./models/Cart');
const Order = require('./models/Order');

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  await User.deleteMany({});
  await Product.deleteMany({});
  await Cart.deleteMany({});
  await Order.deleteMany({});
  console.log('Cleared existing data');

  const hashedSeller = await bcrypt.hash('seller123', 10);
  const hashedCustomer = await bcrypt.hash('customer123', 10);

  const [seller1, seller2, customer] = await User.insertMany([
    { name: 'Alex Tech', email: 'seller1@nexstore.com', password: hashedSeller, role: 'seller' },
    { name: 'Gear Hub', email: 'seller2@nexstore.com', password: hashedSeller, role: 'seller' },
    { name: 'John Doe', email: 'customer@nexstore.com', password: hashedCustomer, role: 'customer' },
  ]);
  console.log('Users seeded');

  const products = await Product.insertMany([
    {
      name: 'Apple MacBook Pro 14"',
      price: 1999.99,
      description: 'M3 Pro chip, 18GB RAM, 512GB SSD. The most powerful MacBook ever built for professionals.',
      imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80',
      category: 'laptops',
      stock: 15,
      sellerId: seller1._id,
    },
    {
      name: 'iPhone 15 Pro Max',
      price: 1299.99,
      description: 'Titanium design, A17 Pro chip, 48MP camera system with 5x optical zoom.',
      imageUrl: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&q=80',
      category: 'phones',
      stock: 30,
      sellerId: seller1._id,
    },
    {
      name: 'Sony WH-1000XM5',
      price: 349.99,
      description: 'Industry-leading noise cancellation, 30-hour battery life, crystal-clear hands-free calling.',
      imageUrl: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80',
      category: 'earbuds',
      stock: 50,
      sellerId: seller1._id,
    },
    {
      name: 'Keychron Q1 Pro',
      price: 199.99,
      description: 'Gasket-mounted 75% wireless mechanical keyboard with QMK/VIA support and RGB backlighting.',
      imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80',
      category: 'keyboards',
      stock: 25,
      sellerId: seller1._id,
    },
    {
      name: 'LG UltraWide 34" Monitor',
      price: 699.99,
      description: '34" IPS QHD display, 160Hz refresh rate, HDR10, USB-C 90W charging, perfect for multitasking.',
      imageUrl: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?w=800&q=80',
      category: 'monitors',
      stock: 12,
      sellerId: seller2._id,
    },
    {
      name: 'Samsung Galaxy S24 Ultra',
      price: 1199.99,
      description: 'Snapdragon 8 Gen 3, built-in S Pen, 200MP camera, 5000mAh battery with 45W fast charging.',
      imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
      category: 'phones',
      stock: 20,
      sellerId: seller2._id,
    },
    {
      name: 'Apple AirPods Pro 2nd Gen',
      price: 249.99,
      description: 'Active Noise Cancellation, Transparency mode, Adaptive Audio, Personalized Spatial Audio.',
      imageUrl: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=800&q=80',
      category: 'earbuds',
      stock: 40,
      sellerId: seller2._id,
    },
    {
      name: 'Apple Watch Ultra 2',
      price: 799.99,
      description: 'Adventure-ready smartwatch with precision dual-frequency GPS, 60-hour battery, titanium case.',
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
      category: 'wearables',
      stock: 18,
      sellerId: seller2._id,
    },
    {
      name: 'Dell XPS 15',
      price: 1749.99,
      description: 'Intel Core i7-13700H, NVIDIA RTX 4060, 16GB DDR5, 512GB NVMe SSD, 3.5K OLED display.',
      imageUrl: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80',
      category: 'laptops',
      stock: 10,
      sellerId: seller1._id,
    },
    {
      name: 'iPad Pro 12.9"',
      price: 1099.99,
      description: 'M2 chip, Liquid Retina XDR display, Wi-Fi 6E, USB-C with Thunderbolt, Center Stage camera.',
      imageUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80',
      category: 'tablets',
      stock: 22,
      sellerId: seller2._id,
    },
  ]);
  console.log('Products seeded');

  const daysAgo = (n) => new Date(Date.now() - n * 24 * 60 * 60 * 1000);

  await Order.insertMany([
    {
      userId: customer._id,
      items: [
        { productId: products[0]._id, name: products[0].name, price: products[0].price, qty: 1, sellerId: seller1._id },
        { productId: products[3]._id, name: products[3].name, price: products[3].price, qty: 1, sellerId: seller1._id },
      ],
      total: products[0].price + products[3].price,
      status: 'delivered',
      createdAt: daysAgo(30),
    },
    {
      userId: customer._id,
      items: [
        { productId: products[1]._id, name: products[1].name, price: products[1].price, qty: 1, sellerId: seller1._id },
        { productId: products[6]._id, name: products[6].name, price: products[6].price, qty: 2, sellerId: seller2._id },
      ],
      total: products[1].price + products[6].price * 2,
      status: 'delivered',
      createdAt: daysAgo(15),
    },
    {
      userId: customer._id,
      items: [
        { productId: products[7]._id, name: products[7].name, price: products[7].price, qty: 1, sellerId: seller2._id },
        { productId: products[4]._id, name: products[4].name, price: products[4].price, qty: 1, sellerId: seller2._id },
      ],
      total: products[7].price + products[4].price,
      status: 'shipped',
      createdAt: daysAgo(5),
    },
    {
      userId: customer._id,
      items: [
        { productId: products[9]._id, name: products[9].name, price: products[9].price, qty: 1, sellerId: seller2._id },
      ],
      total: products[9].price,
      status: 'pending',
      createdAt: daysAgo(1),
    },
  ]);
  console.log('Orders seeded');

  console.log('\n✅ Seed complete!');
  console.log('──────────────────────────────────────────');
  console.log('Seller 1:   seller1@nexstore.com / seller123');
  console.log('Seller 2:   seller2@nexstore.com / seller123');
  console.log('Customer:   customer@nexstore.com / customer123');
  console.log('──────────────────────────────────────────');
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
