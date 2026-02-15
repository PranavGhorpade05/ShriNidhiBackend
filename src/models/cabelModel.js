const pool = require('../db');

async function getAllCustomers() {
  const [rows] = await pool.execute('SELECT * FROM cabel_customers');
  return rows;
}

async function getInvoicesForCustomer(customerId) {
  const [rows] = await pool.execute('SELECT * FROM cabel_invoices WHERE customer_id = ?', [customerId]);
  return rows;
}

async function addCustomer(data) {
  const { customer_code, name, address, phone, plan, connected_on } = data;
  const [result] = await pool.execute(
    'INSERT INTO cabel_customers (customer_code,name,address,phone,plan,connected_on) VALUES (?,?,?,?,?,?)',
    [customer_code, name, address || null, phone || null, plan || null, connected_on || null]
  );
  return result.insertId;
}

module.exports = { getAllCustomers, getInvoicesForCustomer, addCustomer };
