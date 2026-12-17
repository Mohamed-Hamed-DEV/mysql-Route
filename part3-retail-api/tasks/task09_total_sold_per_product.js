const express = require('express');
const { getPool } = require('./task01_db_setup');

const router = express.Router();

// Task 9: Retrieve the total quantity sold for each product using SQL aggregate functions
router.get('/', async (req, res) => {
  try {
    const db = getPool();
    const [rows] = await db.query(`
      SELECT p.ProductID, p.ProductName, COALESCE(SUM(s.QuantitySold), 0) AS TotalQuantitySold
      FROM Products p
      LEFT JOIN Sales s ON p.ProductID = s.ProductID
      GROUP BY p.ProductID, p.ProductName
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
