const pool = require('../db');

async function listCustomers(req, res) {
  try {
    const [rows] = await pool.execute('SELECT * FROM cabel_customers ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

async function createCustomer(req, res) {
  const { customer_code, name, address, phone, plan, connected_on } = req.body;
  if (!customer_code || !name) return res.status(400).json({ error: 'Missing fields' });
  try {
    const [result] = await pool.execute(
      'INSERT INTO cabel_customers (customer_code,name,address,phone,plan,connected_on) VALUES (?,?,?,?,?,?)',
      [customer_code, name, address || null, phone || null, plan || null, connected_on || null]
    );
    res.status(201).json({ id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

async function listInvoices(req, res) {
  const customerId = req.params.id;
  try {
    const [rows] = await pool.execute('SELECT * FROM cabel_invoices WHERE customer_id = ? ORDER BY id DESC', [customerId]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

async function summary(req, res) {
  try {
    const [[{ totalCustomers }]] = await pool.query('SELECT COUNT(*) AS totalCustomers FROM cabel_customers');
    const [[{ pendingInvoices }]] = await pool.query('SELECT COUNT(*) AS pendingInvoices FROM cabel_invoices WHERE paid = 0');
    const [[{ totalRevenue }]] = await pool.query('SELECT IFNULL(SUM(amount),0) AS totalRevenue FROM cabel_invoices WHERE paid = 1');
    res.json({ totalCustomers: Number(totalCustomers), pendingInvoices: Number(pendingInvoices), totalRevenue: Number(totalRevenue) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

module.exports = { listCustomers, createCustomer, listInvoices };

