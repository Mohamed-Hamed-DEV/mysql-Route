const express = require('express');
const { getPool } = require('./task01_db_setup');

const router = express.Router();

// Task 8: Delete the product 'Eggs'
router.delete('/', async (req, res) => {
  try {
    const db = getPool();
    const [result] = await db.execute(
      'DELETE FROM Products WHERE ProductName = ?',
      ['Eggs']
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Product "Eggs" not found' });
    }
    res.json({ message: 'Product "Eggs" deleted', affectedRows: result.affectedRows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
