const express = require('express');
const { getPool } = require('./task01_db_setup');

const router = express.Router();

// Record a sale
router.post('/', async (req, res) => {
  try {
    const { ProductID, QuantitySold, SaleDate } = req.body;
    const db = getPool();
    const [result] = await db.execute(
      'INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)',
      [ProductID, QuantitySold, SaleDate]
    );
    res.status(201).json({ message: 'Sale recorded', SaleID: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Retrieve all sales
router.get('/', async (req, res) => {
  try {
    const db = getPool();
    const [rows] = await db.query('SELECT * FROM Sales');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Retrieve sales for a specific product
router.get('/product/:productId', async (req, res) => {
  try {
    const db = getPool();
    const [rows] = await db.execute('SELECT * FROM Sales WHERE ProductID = ?', [req.params.productId]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
