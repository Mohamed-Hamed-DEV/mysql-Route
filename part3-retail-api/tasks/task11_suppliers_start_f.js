const express = require('express');
const { getPool } = require('./task01_db_setup');

const router = express.Router();

// Task 11: Retrieve suppliers whose names start with 'F'
router.get('/', async (req, res) => {
  try {
    const db = getPool();
    const [rows] = await db.query(
      "SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%'"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
