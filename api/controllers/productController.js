const Product = require('../models/Product');

// List all products
async function listProducts(req, res) {
  try {
    const products = await Product.find().sort({ createdAt: -1 }).limit(200);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching products', error: err.message });
  }
}

// Get single product by ID
async function getProduct(req, res) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    res.status(400).json({ message: 'Invalid product ID', error: err.message });
  }
}

// Create a new product
async function createProduct(req, res) {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: 'Error creating product', error: err.message });
  }
}

module.exports = {
  listProducts,
  getProduct,
  createProduct,
};
