const express = require('express');
const { getPool } = require('./task01_db_setup');

const router = express.Router();

// Create a supplier
router.post('/', async (req, res) => {
  try {
    const { SupplierName, ContactNumber } = req.body;
    const db = getPool();
    const [result] = await db.execute(
      'INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)',
      [SupplierName, ContactNumber]
    );
    res.status(201).json({ message: 'Supplier created', SupplierID: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Retrieve all suppliers
router.get('/', async (req, res) => {
  try {
    const db = getPool();
    const [rows] = await db.query('SELECT * FROM Suppliers');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update supplier information
router.put('/:id', async (req, res) => {
  try {
    const { SupplierName, ContactNumber } = req.body;
    const db = getPool();
    const [result] = await db.execute(
      'UPDATE Suppliers SET SupplierName = ?, ContactNumber = ? WHERE SupplierID = ?',
      [SupplierName, ContactNumber, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Supplier not found' });
    }
    res.json({ message: 'Supplier updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a supplier
router.delete('/:id', async (req, res) => {
  try {
    const db = getPool();
    const [result] = await db.execute('DELETE FROM Suppliers WHERE SupplierID = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Supplier not found' });
    }
    res.json({ message: 'Supplier deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
