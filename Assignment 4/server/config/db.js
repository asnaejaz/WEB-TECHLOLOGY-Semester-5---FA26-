const mongoose = require('mongoose');

async function connectDB() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/coco_bar_assignment4';
  await mongoose.connect(uri);
  console.log('MongoDB connected successfully');
}

module.exports = connectDB;
