const express = require('express');
const { getPool } = require('./task01_db_setup');

const router = express.Router();

// Task 6: Insert initial supplier, three products, and a sale of 2 units of Milk
router.post('/', async (req, res) => {
  const db = getPool();
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();

    // 6a. Add supplier 'FreshFoods'
    const [supplierResult] = await conn.execute(
      'INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)',
      ['FreshFoods', '01001234567']
    );
    const supplierId = supplierResult.insertId;

    // 6b. Insert Milk, Bread, Eggs provided by FreshFoods
    const [milkResult] = await conn.execute(
      'INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)',
      ['Milk', 15.00, 50, supplierId]
    );
    await conn.execute(
      'INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)',
      ['Bread', 10.00, 30, supplierId]
    );
    await conn.execute(
      'INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)',
      ['Eggs', 20.00, 40, supplierId]
    );

    // 6c. Add a sale of 2 units of 'Milk' on '2025-05-20'
    const [saleResult] = await conn.execute(
      'INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)',
      [milkResult.insertId, 2, '2025-05-20']
    );

    await conn.commit();
    res.status(201).json({
      message: 'Seed data inserted successfully',
      supplierId,
      milkProductId: milkResult.insertId,
      saleId: saleResult.insertId,
    });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ error: err.message });
  } finally {
    conn.release();
  }
});

module.exports = router;
