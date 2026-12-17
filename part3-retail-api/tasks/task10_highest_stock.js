const express = require('express');
const { getPool } = require('./task01_db_setup');

const router = express.Router();

// Task 10: Retrieve the product with the highest stock quantity
router.get('/', async (req, res) => {
  try {
    const db = getPool();
    const [rows] = await db.query(`
      SELECT *
      FROM Products
      ORDER BY StockQuantity DESC
      LIMIT 1
    `);
    if (rows.length === 0) {
      return res.status(404).json({ message: 'No products found' });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
