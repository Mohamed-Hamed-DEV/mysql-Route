const express = require('express');
const { getPool } = require('./task01_db_setup');

const router = express.Router();

// Task 7: Update the price of 'Bread' to 25.00
router.patch('/', async (req, res) => {
  try {
    const db = getPool();
    const [result] = await db.execute(
      'UPDATE Products SET Price = ? WHERE ProductName = ?',
      [25.00, 'Bread']
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Product "Bread" not found' });
    }
    res.json({ message: 'Price of Bread updated to 25.00', affectedRows: result.affectedRows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
