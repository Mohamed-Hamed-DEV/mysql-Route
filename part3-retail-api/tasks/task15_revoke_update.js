const express = require('express');
const { DB_NAME, getPool } = require('./task01_db_setup');

const router = express.Router();

// Task 15: Revoke the UPDATE permission from 'store_manager'
router.post('/', async (req, res) => {
  try {
    const db = getPool();
    await db.query(
      `REVOKE UPDATE ON \`${DB_NAME}\`.* FROM 'store_manager'@'localhost'`
    );
    await db.query('FLUSH PRIVILEGES');

    res.json({
      message: `UPDATE permission revoked from 'store_manager'@'localhost' on ${DB_NAME}.*`,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
