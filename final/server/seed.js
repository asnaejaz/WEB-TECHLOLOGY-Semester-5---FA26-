require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");
const products = require("./data/products.json");
const { P } = require("./config/numbers");

async function seed() {
  await connectDB();
  try {
    if (products.length !== P) {
      throw new Error(`Exactly ${P} products are required`);
    }
    await Product.deleteMany({}); // no duplicates on repeated runs
    await Product.insertMany(products);
    console.log(`${P} products inserted successfully`);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
