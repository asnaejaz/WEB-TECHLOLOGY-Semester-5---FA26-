const express = require('express');
const Product = require('../models/Product');
const { requireAuth } = require('../middlewares/auth');
const router = express.Router();

router.get('/', (req, res) => res.render('index', { title: 'COCO BAR | Bakery & Cafe' }));
router.get('/product/:id', (req, res) => res.render('product', { title: 'Product Details', productId: req.params.id }));
router.get('/cart', (req, res) => res.render('cart', { title: 'Your Cart' }));
router.get('/checkout', requireAuth, (req, res) => res.render('checkout', { title: 'Checkout' }));
router.get('/login', (req, res) => res.render('login', { title: 'Login' }));
router.get('/register', (req, res) => res.render('register', { title: 'Create Account' }));
router.get('/health', (req, res) => res.status(200).json({ status: 'ok', message: 'COCO BAR server is running.' }));

module.exports = router;
