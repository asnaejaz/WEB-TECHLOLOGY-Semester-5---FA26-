const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");

const router = express.Router();

const Q = 5;
const T = 2200;
const SHIPPING = 200;

// GET /cart - Display cart
router.get("/cart", async (req, res, next) => {
  try {
    if (!req.session.cart) {
      req.session.cart = [];
    }

    // Get product IDs from session cart
    const ids = req.session.cart
      .filter((item) => mongoose.isValidObjectId(item.productId))
      .map((item) => item.productId);

    // One database query using $in
    const products = await Product.find({
      _id: { $in: ids },
    });

    // Remove products that no longer exist
    const validCart = [];
    const cartItems = [];

    for (const item of req.session.cart) {
      const product = products.find(
        (p) => p._id.toString() === item.productId.toString(),
      );

      if (!product) {
        continue;
      }

      validCart.push(item);

      cartItems.push({
        product: product,
        qty: item.qty,
        lineTotal: product.price * item.qty,
      });
    }

    // Update session cart if products were deleted
    if (validCart.length !== req.session.cart.length) {
      req.session.cart = validCart;
      req.flash(
        "error",
        "Some products were deleted and have been removed from your cart.",
      );
    }

    // Calculate subtotal using reduce()
    const subtotal = cartItems.reduce(
      (total, item) => total + item.lineTotal,
      0,
    );

    // Calculate shipping
    const shipping = subtotal >= T ? 0 : SHIPPING;

    // Calculate grand total
    const grandTotal = subtotal + shipping;

    // Amount remaining for free shipping
    const remaining = Math.max(0, T - subtotal);

    res.render("cart", {
      title: "Shopping Cart",
      cartItems,
      subtotal,
      shipping,
      grandTotal,
      remaining,
    });
  } catch (error) {
    next(error);
  }
});

// POST /cart/add/:id - Add product
router.post("/cart/add/:id", async (req, res, next) => {
  try {
    const id = req.params.id;

    if (!mongoose.isValidObjectId(id)) {
      req.flash("error", "Invalid product.");
      return res.redirect(req.get("Referer") || "/");
    }

    const product = await Product.findById(id);

    if (!product) {
      req.flash("error", "Product not found.");
      return res.redirect(req.get("Referer") || "/");
    }

    if (product.stock <= 0) {
      req.flash("error", product.name + " is out of stock.");
      return res.redirect(req.get("Referer") || "/");
    }

    const qty = Number(req.body.qty || 1);

    if (!Number.isInteger(qty) || qty < 1) {
      req.flash("error", "Please enter a valid quantity.");
      return res.redirect(req.get("Referer") || "/");
    }

    if (!req.session.cart) {
      req.session.cart = [];
    }

    const existingItem = req.session.cart.find(
      (item) => item.productId.toString() === product._id.toString(),
    );

    const currentQty = existingItem ? existingItem.qty : 0;
    const limit = Math.min(Q, product.stock);

    if (currentQty + qty > limit) {
      req.flash(
        "error",
        "Maximum quantity for " + product.name + " is " + limit + ".",
      );
      return res.redirect(req.get("Referer") || "/");
    }

    if (existingItem) {
      existingItem.qty += qty;
    } else {
      req.session.cart.push({
        productId: product._id,
        qty: qty,
      });
    }

    req.flash("success", product.name + " added to cart");

    res.redirect(req.get("Referer") || "/");
  } catch (error) {
    next(error);
  }
});

// POST /cart/update/:id - Update quantity
router.post("/cart/update/:id", async (req, res, next) => {
  try {
    const id = req.params.id;

    if (!mongoose.isValidObjectId(id)) {
      req.flash("error", "Invalid product.");
      return res.redirect("/cart");
    }

    const product = await Product.findById(id);

    if (!product) {
      req.session.cart = (req.session.cart || []).filter(
        (item) => item.productId.toString() !== id,
      );

      req.flash("error", "Product not found and removed from cart.");
      return res.redirect("/cart");
    }

    const qty = Number(req.body.qty);

    if (!Number.isInteger(qty)) {
      req.flash("error", "Please enter a valid quantity.");
      return res.redirect("/cart");
    }

    if (!req.session.cart) {
      req.session.cart = [];
    }

    const index = req.session.cart.findIndex(
      (item) => item.productId.toString() === product._id.toString(),
    );

    if (index === -1) {
      req.flash("error", "Product is not in your cart.");
      return res.redirect("/cart");
    }

    // Quantity zero or less removes the item
    if (qty <= 0) {
      req.session.cart.splice(index, 1);
      req.flash("success", product.name + " removed from cart.");
      return res.redirect("/cart");
    }

    if (product.stock <= 0) {
      req.session.cart.splice(index, 1);
      req.flash("error", product.name + " is out of stock and was removed.");
      return res.redirect("/cart");
    }

    const limit = Math.min(Q, product.stock);

    if (qty > limit) {
      req.flash(
        "error",
        "Maximum quantity for " + product.name + " is " + limit + ".",
      );
      return res.redirect("/cart");
    }

    req.session.cart[index].qty = qty;

    req.flash("success", "Cart updated successfully.");

    res.redirect("/cart");
  } catch (error) {
    next(error);
  }
});

// POST /cart/remove/:id - Remove one product
router.post("/cart/remove/:id", (req, res) => {
  const id = req.params.id;

  req.session.cart = (req.session.cart || []).filter(
    (item) => item.productId.toString() !== id,
  );

  req.flash("success", "Product removed from cart.");

  res.redirect("/cart");
});

// POST /cart/clear - Clear entire cart
router.post("/cart/clear", (req, res) => {
  req.session.cart = [];

  req.flash("success", "Your cart has been cleared.");

  res.redirect("/cart");
});

module.exports = router;
