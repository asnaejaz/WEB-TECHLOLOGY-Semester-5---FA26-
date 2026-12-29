const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const { Q, T } = require("../config/numbers");

const router = express.Router();
const SHIPPING = 200;

const goBack = (req, res) => res.redirect(req.get("Referer") || "/");

const removeFromCart = (req, id) => {
  req.session.cart = (req.session.cart || []).filter(
    (item) => item.productId !== id,
  );
};

// GET /cart
router.get("/", async (req, res, next) => {
  try {
    const cart = req.session.cart || [];

    // One database query for all products in the cart
    const products = await Product.find({
      _id: { $in: cart.map((item) => item.productId) },
    });

    const messages = [];

    const cartItems = cart
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);

        if (!product) {
          messages.push("A product no longer exists and was removed from your cart.");
          return null;
        }

        // Stock may have been lowered since the item was added
        const qty = Math.min(item.qty, Q, product.stock);

        if (qty < item.qty) {
          messages.push(
            qty > 0
              ? `${product.name} was reduced to ${qty}, the current limit.`
              : `${product.name} is out of stock and was removed.`,
          );
        }

        return { product, qty, lineTotal: product.price * qty };
      })
      .filter((item) => item && item.qty > 0);

    if (messages.length > 0) {
      req.session.cart = cartItems.map((item) => ({
        productId: item.product.id,
        qty: item.qty,
      }));
      // cartFlash has already run for this request, so update res.locals
      // directly to show the message and the new count on this page
      res.locals.flash.error.push(...messages);
      res.locals.cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
    }

    const subtotal = cartItems.reduce((sum, item) => sum + item.lineTotal, 0);
    const shipping = subtotal >= T ? 0 : SHIPPING;

    res.render("cart", {
      title: "Shopping Cart",
      cartItems,
      subtotal,
      shipping,
      grandTotal: subtotal + shipping,
      remaining: Math.max(0, T - subtotal),
    });
  } catch (error) {
    next(error);
  }
});

// POST /cart/add/:id
router.post("/add/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = mongoose.isValidObjectId(id)
      ? await Product.findById(id)
      : null;

    if (!product) {
      req.flash("error", "Product not found.");
      return goBack(req, res);
    }

    if (product.stock <= 0) {
      req.flash("error", `${product.name} is out of stock.`);
      return goBack(req, res);
    }

    // Cards send no quantity, so it defaults to 1
    const qty = Number(req.body.qty ?? 1);

    if (!Number.isInteger(qty) || qty < 1) {
      req.flash("error", "Please enter a valid quantity.");
      return goBack(req, res);
    }

    const cart = req.session.cart || [];
    const item = cart.find((entry) => entry.productId === product.id);
    const newQty = (item ? item.qty : 0) + qty;
    const limit = Math.min(Q, product.stock);

    if (newQty > limit) {
      req.flash("error", `Maximum quantity for ${product.name} is ${limit}.`);
      return goBack(req, res);
    }

    if (item) item.qty = newQty;
    else cart.push({ productId: product.id, qty });

    req.session.cart = cart;
    req.flash("success", `${product.name} added to cart`);
    goBack(req, res);
  } catch (error) {
    next(error);
  }
});

// POST /cart/update/:id
router.post("/update/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = (req.session.cart || []).find((entry) => entry.productId === id);

    if (!item) {
      req.flash("error", "Product is not in your cart.");
      return res.redirect("/cart");
    }

    const product = await Product.findById(id);

    if (!product) {
      removeFromCart(req, id);
      req.flash("error", "Product no longer exists and was removed from your cart.");
      return res.redirect("/cart");
    }

    const qty = Number(req.body.qty);

    if (req.body.qty === "" || !Number.isInteger(qty)) {
      req.flash("error", "Please enter a valid quantity.");
      return res.redirect("/cart");
    }

    if (qty <= 0) {
      removeFromCart(req, id);
      req.flash("success", `${product.name} removed from cart.`);
      return res.redirect("/cart");
    }

    const limit = Math.min(Q, product.stock);

    if (qty > limit) {
      req.flash("error", `Maximum quantity for ${product.name} is ${limit}.`);
      return res.redirect("/cart");
    }

    item.qty = qty;
    req.flash("success", "Cart updated successfully.");
    res.redirect("/cart");
  } catch (error) {
    next(error);
  }
});

// POST /cart/remove/:id
router.post("/remove/:id", (req, res) => {
  removeFromCart(req, req.params.id);
  req.flash("success", "Product removed from cart.");
  res.redirect("/cart");
});

// POST /cart/clear
router.post("/clear", (req, res) => {
  req.session.cart = [];
  req.flash("success", "Your cart has been cleared.");
  res.redirect("/cart");
});

module.exports = router;
