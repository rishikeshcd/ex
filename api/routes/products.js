const express = require('express');
const { listProducts, getProduct, createProduct } = require('../controllers/productController');

const router = express.Router();

// GET /api/products - list all products
router.get('/', listProducts);

// GET /api/products/:id - get single product
router.get('/:id', getProduct);

// POST /api/products - create a new product
router.post('/', createProduct);

module.exports = router;
