const express = require('express');
const { getPool } = require('./task01_db_setup');

const router = express.Router();

// Task 13: Retrieve all sales including Product name, Quantity sold, and Sale date using SQL JOIN
router.get('/', async (req, res) => {
  try {
    const db = getPool();
    const [rows] = await db.query(`
      SELECT s.SaleID, p.ProductName, s.QuantitySold, s.SaleDate
      FROM Sales s
      INNER JOIN Products p ON s.ProductID = p.ProductID
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
