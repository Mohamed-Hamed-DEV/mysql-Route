const express = require('express');
const { getPool } = require('./task01_db_setup');

const router = express.Router();

// Task 12: Retrieve all products that have never been sold
router.get('/', async (req, res) => {
  try {
    const db = getPool();
    const [rows] = await db.query(`
      SELECT p.*
      FROM Products p
      LEFT JOIN Sales s ON p.ProductID = s.ProductID
      WHERE s.SaleID IS NULL
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
