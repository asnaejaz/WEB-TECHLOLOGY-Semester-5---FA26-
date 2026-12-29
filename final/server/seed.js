require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Product = require('./models/Product');

async function seed() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/coco_bar_assignment4';
  await mongoose.connect(uri);
  const products = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'products.json'), 'utf8'));
  await Product.deleteMany({});
  await Product.insertMany(products.map(({ id, ...product }) => product));
  console.log(`${products.length} COCO BAR products inserted.`);
  await mongoose.disconnect();
}
seed().catch(error => { console.error(error); process.exit(1); });
