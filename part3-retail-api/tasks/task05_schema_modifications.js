const express = require('express');
const { getPool } = require('./task01_db_setup');

const router = express.Router();

// Add a Category column to the Products table
router.post('/add-category', async (req, res) => {
  try {
    const db = getPool();
    await db.query('ALTER TABLE Products ADD COLUMN Category VARCHAR(100)');
    res.json({ message: 'Category column added to Products table' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Remove the Category column from the Products table
router.delete('/remove-category', async (req, res) => {
  try {
    const db = getPool();
    await db.query('ALTER TABLE Products DROP COLUMN Category');
    res.json({ message: 'Category column removed from Products table' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Change ContactNumber to VARCHAR(15)
router.patch('/modify-contact', async (req, res) => {
  try {
    const db = getPool();
    await db.query('ALTER TABLE Suppliers MODIFY COLUMN ContactNumber VARCHAR(15)');
    res.json({ message: 'ContactNumber column changed to VARCHAR(15)' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a NOT NULL constraint to ProductName
router.patch('/product-name-not-null', async (req, res) => {
  try {
    const db = getPool();
    await db.query('ALTER TABLE Products MODIFY COLUMN ProductName TEXT NOT NULL');
    res.json({ message: 'NOT NULL constraint added to ProductName' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
