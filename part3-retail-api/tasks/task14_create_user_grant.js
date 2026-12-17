const express = require('express');
const { DB_NAME, getPool } = require('./task01_db_setup');

const router = express.Router();

// Task 14: Create MySQL user 'store_manager' and grant SELECT, INSERT, UPDATE on all tables
router.post('/', async (req, res) => {
  try {
    const password = (req.body && req.body.password) || 'manager123';
    const db = getPool();

    await db.query(
      `CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY ${db.escape(password)}`
    );
    await db.query(
      `GRANT SELECT, INSERT, UPDATE ON \`${DB_NAME}\`.* TO 'store_manager'@'localhost'`
    );
    await db.query('FLUSH PRIVILEGES');

    res.json({
      message: `User 'store_manager'@'localhost' created and granted SELECT, INSERT, UPDATE on ${DB_NAME}.*`,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
