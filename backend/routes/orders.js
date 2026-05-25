const express = require('express');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { protect, requireSeller } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id }).populate('items.productId');
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const items = cart.items.map((i) => ({
      productId: i.productId._id,
      name: i.productId.name,
      price: i.productId.price,
      qty: i.qty,
      sellerId: i.productId.sellerId,
    }));

    const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    const order = await Order.create({ userId: req.user._id, items, total });

    await Promise.all(
      items.map((i) =>
        Product.findByIdAndUpdate(i.productId, { $inc: { stock: -i.qty } })
      )
    );

    await Cart.findOneAndUpdate({ userId: req.user._id }, { items: [] });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/my', protect, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/seller', protect, requireSeller, async (req, res) => {
  try {
    const sellerId = req.user._id.toString();
    const orders = await Order.find({
      'items.sellerId': req.user._id,
    }).sort({ createdAt: -1 });

    const filtered = orders.map((o) => ({
      ...o.toObject(),
      items: o.items.filter((i) => i.sellerId && i.sellerId.toString() === sellerId),
    }));

    res.json(filtered);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/stats', protect, requireSeller, async (req, res) => {
  try {
    const sellerId = req.user._id.toString();
    const orders = await Order.find({ 'items.sellerId': req.user._id });

    let totalRevenue = 0;
    const productMap = {};

    orders.forEach((order) => {
      order.items
        .filter((i) => i.sellerId && i.sellerId.toString() === sellerId)
        .forEach((item) => {
          const revenue = item.price * item.qty;
          totalRevenue += revenue;
          if (!productMap[item.name]) {
            productMap[item.name] = { name: item.name, revenue: 0, qty: 0 };
          }
          productMap[item.name].revenue += revenue;
          productMap[item.name].qty += item.qty;
        });
    });

    const topProducts = Object.values(productMap)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);

    res.json({
      totalRevenue: Math.round(totalRevenue * 100) / 100,
      totalOrders: orders.length,
      topProducts,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
