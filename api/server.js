// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());

// CORS - allow front-end origin or allow all in dev if FRONTEND_ORIGIN is not set
const allowedOrigin = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';
app.use(cors({ origin: allowedOrigin }));
console.log('CORS enabled for origin:', allowedOrigin);

// MongoDB connection: prefer MONGODB_URI, otherwise use the provided URI
const fallbackUri = "mongodb+srv://rishikeshcd123_db_user:dMQDqBrsQKKl99aE@cluster0.mdpzkqc.mongodb.net/?appName=Cluster0";
const uri = process.env.MONGODB_URI || fallbackUri;

mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log(`✅ Connected to MongoDB (${uri})`))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Basic test route
app.get('/', (req, res) => {
  res.send('✅ Node.js backend running with MongoDB!');
});

// Register API routes (if present)
try {
  const productsRouter = require('./routes/products');
  app.use('/api/products', productsRouter);
} catch (err) {
  console.warn('Products routes not found:', err.message);
}

// Mock checkout endpoint
app.post('/api/checkout', (req, res) => {
  const { cart = [], customer = null } = req.body || {};
  const total = cart.reduce((s, item) => s + (item.price || 0) * (item.qty || 1), 0);
  res.json({ ok: true, orderId: `ORD-${Date.now()}`, total, items: cart.length, customer });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
