const express = require('express');
const { DB_NAME, getPool } = require('./task01_db_setup');

const router = express.Router();

// Task 16: Grant DELETE permission to 'store_manager' only on the Sales table
router.post('/', async (req, res) => {
  try {
    const db = getPool();
    await db.query(
      `GRANT DELETE ON \`${DB_NAME}\`.Sales TO 'store_manager'@'localhost'`
    );
    await db.query('FLUSH PRIVILEGES');

    res.json({
      message: `DELETE permission granted to 'store_manager'@'localhost' on ${DB_NAME}.Sales`,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
