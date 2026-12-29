const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const { requireAuth } = require("../middlewares/auth");

const router = express.Router();

// HOME PAGE
router.get("/", async (req, res, next) => {
  try {
    const products = await Product.find();

    res.render("index", {
      title: "COCO BAR | Bakery & Cafe",
      products,
    });
  } catch (error) {
    next(error);
  }
});

// PRODUCT DETAILS PAGE
router.get("/products/:id", async (req, res, next) => {
  try {
    // Check whether ID is a valid MongoDB ObjectId
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).render("404", {
        title: "Product Not Found",
      });
    }

    const product = await Product.findById(req.params.id);

    // Check whether product exists
    if (!product) {
      return res.status(404).render("404", {
        title: "Product Not Found",
      });
    }

    res.render("product", {
      title: product.name,
      product,
    });
  } catch (error) {
    next(error);
  }
});

// OTHER EXISTING PAGES
router.get("/cart", (req, res) => res.render("cart", { title: "Your Cart" }));

router.get("/checkout", requireAuth, (req, res) =>
  res.render("checkout", { title: "Checkout" }),
);

router.get("/login", (req, res) => res.render("login", { title: "Login" }));

router.get("/register", (req, res) =>
  res.render("register", { title: "Create Account" }),
);

router.get("/health", (req, res) =>
  res.status(200).json({
    status: "ok",
    message: "COCO BAR server is running.",
  }),
);

module.exports = router;
