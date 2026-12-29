const express = require('express');
const Product = require('../../models/Product');
const router = express.Router();

// GET /api/products — list products from MongoDB
router.get('/', async (req, res, next) => {
  try {
    const products = await Product.find().sort({ _id: 1 });
    res.status(200).json(products);
  } catch (error) { next(error); }
});

// GET /api/products/:id — one product
router.get('/:id', async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    res.status(200).json(product);
  } catch (error) {
    if (error.name === 'CastError') return res.status(404).json({ message: 'Product not found.' });
    next(error);
  }
});

module.exports = router;
