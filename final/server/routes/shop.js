const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");

const router = express.Router();

const productNotFound = (res) =>
  res.status(404).render("404", {
    title: "Product Not Found",
    heading: "Product not found",
  });

// Home page
router.get("/", async (req, res, next) => {
  try {
    const products = await Product.find();
    res.render("index", { title: "COCO BAR | Bakery & Cafe", products });
  } catch (error) {
    next(error);
  }
});

// Product page
router.get("/products/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return productNotFound(res);

    const product = await Product.findById(req.params.id);
    if (!product) return productNotFound(res);

    res.render("product", { title: product.name, product });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
