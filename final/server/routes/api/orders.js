const express = require('express');
const mongoose = require('mongoose');
const Order = require('../../models/Order');
const Product = require('../../models/Product');
const { requireAuth } = require('../../middlewares/auth');
const router = express.Router();

// POST /api/orders — only authenticated users can create orders
router.post('/', requireAuth, async (req, res, next) => {
  try {
    const { items, address } = req.body;
    if (!Array.isArray(items) || items.length === 0 || !address || !String(address).trim()) {
      return res.status(400).json({ message: 'A non-empty cart and delivery address are required.' });
    }

    const orderItems = [];
    let total = 0;
    for (const item of items) {
      const quantity = Number(item.quantity);
      if (!mongoose.isValidObjectId(item.productId) || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
        return res.status(400).json({ message: 'Each cart item must have a valid productId and quantity (1–20).' });
      }
      const product = await Product.findById(item.productId);
      if (!product) return res.status(404).json({ message: 'One of the selected products no longer exists.' });
      orderItems.push({ product: product._id, name: product.name, price: product.price, quantity });
      total += product.price * quantity; // Never trust prices sent by the browser.
    }

    const order = await Order.create({ user: req.session.user.id, items: orderItems, total, address: String(address).trim() });
    res.status(201).json({ message: 'Order created successfully.', orderId: order._id, total: order.total, status: order.status });
  } catch (error) { next(error); }
});

module.exports = router;
