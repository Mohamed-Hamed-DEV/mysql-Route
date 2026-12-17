const express = require('express');

// Task 1: Database & Connection Pool Setup
const { initializeDatabase } = require('./tasks/task01_db_setup');

// Tasks 2-16: Individual Route Modules
const task02ProductsCrud = require('./tasks/task02_products_crud');
const task03SuppliersCrud = require('./tasks/task03_suppliers_crud');
const task04Sales = require('./tasks/task04_sales');
const task05SchemaModifications = require('./tasks/task05_schema_modifications');
const task06SeedData = require('./tasks/task06_seed_data');
const task07UpdateBreadPrice = require('./tasks/task07_update_bread_price');
const task08DeleteEggs = require('./tasks/task08_delete_eggs');
const task09TotalSoldPerProduct = require('./tasks/task09_total_sold_per_product');
const task10HighestStock = require('./tasks/task10_highest_stock');
const task11SuppliersStartF = require('./tasks/task11_suppliers_start_f');
const task12NeverSoldProducts = require('./tasks/task12_never_sold_products');
const task13SalesWithProduct = require('./tasks/task13_sales_with_product');
const task14CreateUserGrant = require('./tasks/task14_create_user_grant');
const task15RevokeUpdate = require('./tasks/task15_revoke_update');
const task16GrantDeleteSales = require('./tasks/task16_grant_delete_sales');

const app = express();
app.use(express.json());

// Mount all task routers
app.use('/products', task02ProductsCrud);
app.use('/suppliers', task03SuppliersCrud);
app.use('/sales', task04Sales);
app.use('/schema', task05SchemaModifications);
app.use('/seed', task06SeedData);
app.use('/tasks/update-bread-price', task07UpdateBreadPrice);
app.use('/tasks/delete-eggs', task08DeleteEggs);
app.use('/reports/total-sold', task09TotalSoldPerProduct);
app.use('/reports/highest-stock', task10HighestStock);
app.use('/reports/suppliers-f', task11SuppliersStartF);
app.use('/reports/never-sold', task12NeverSoldProducts);
app.use('/reports/sales-details', task13SalesWithProduct);
app.use('/admin/create-manager', task14CreateUserGrant);
app.use('/admin/revoke-update', task15RevokeUpdate);
app.use('/admin/grant-delete-sales', task16GrantDeleteSales);

app.get('/', (req, res) => {
  res.json({ message: 'Retail Store API is running' });
});

const PORT = process.env.PORT || 3000;

initializeDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to initialize database:', err.message);
    process.exit(1);
  });
