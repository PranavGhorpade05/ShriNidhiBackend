const pool = require('../db');

async function getAllCustomers() {
  const [rows] = await pool.execute('SELECT * FROM cabel_customers ORDER BY id DESC');
  return rows;
}

async function getInvoicesForCustomer(customerId) {
  const [rows] = await pool.execute('SELECT * FROM cabel_invoices WHERE customer_id = ?', [customerId]);
  return rows;
}

async function addCustomer(data) {
  const { customer_code, name, email, phone, address, plan, connected_on, status, payment_status, amount } = data;
  const [result] = await pool.execute(
    'INSERT INTO cabel_customers (customer_code, name, email, phone, address, plan, connected_on, status, payment_status, amount) VALUES (?,?,?,?,?,?,?,?,?,?)',
    [customer_code, name, email || null, phone || null, address || null, plan || null, connected_on || null, status || 'Active', payment_status || 'Pending', amount || null]
  );
  return result.insertId;
}

module.exports = { getAllCustomers, getInvoicesForCustomer, addCustomer };
