/**
 * Simple seed script for products.
 * Usage: set MONGODB_URI and run `node seed.js` from the api/ folder.
 */
const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce';

async function run() {
  await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to', uri);
  await Product.deleteMany({});

  const sample = [
    { name: 'Basic Tee', description: 'Comfortable cotton tee', price: 19.99, image: '' },
    { name: 'Running Shoes', description: 'Lightweight running shoes', price: 79.99, image: '' },
    { name: 'Coffee Mug', description: 'Ceramic mug 12oz', price: 9.99, image: '' },
    { name: 'Wireless Headphones', description: 'Noise-cancelling headphones', price: 129.99, image: '' },
    { name: 'Notebook', description: 'Hardcover notebook', price: 12.5, image: '' },
  ];

  await Product.insertMany(sample);
  console.log('Seeded', sample.length, 'products');
  process.exit(0);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
