require("dotenv").config();

const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const Product = require("./models/Product");

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Connected to MongoDB");

    const products = JSON.parse(
      fs.readFileSync(path.join(__dirname, "data", "products.json"), "utf8"),
    );

    if (products.length !== 10) {
      throw new Error("Exactly 10 products are required");
    }

    await Product.deleteMany({});

    await Product.insertMany(products);

    console.log("10 products inserted successfully");
  } catch (error) {
    console.log("Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
