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
  const { customer_code, name, email, phone, address, plan, connected_on, status, payment_status, amount } = req.body;
  if (!customer_code || !name) return res.status(400).json({ error: 'Missing fields: customer_code and name required' });
  try {
    const [result] = await pool.execute(
      'INSERT INTO cabel_customers (customer_code, name, email, phone, address, plan, connected_on, status, payment_status, amount) VALUES (?,?,?,?,?,?,?,?,?,?)',
      [customer_code, name, email || null, phone || null, address || null, plan || null, connected_on || null, status || 'Active', payment_status || 'Pending', amount || null]
    );
    res.status(201).json({ id: result.insertId });
  } catch (err) {
    console.error(err);
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'Customer code already exists' });
    }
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

async function updateCustomer(req, res) {
  const customerId = req.params.id;
  const { name, email, phone, address, plan, status, payment_status, amount } = req.body;

  if (!customerId) return res.status(400).json({ error: 'Customer ID is required' });

  try {
    const updateFields = [];
    const updateValues = [];

    if (name !== undefined) {
      updateFields.push('name = ?');
      updateValues.push(name);
    }
    if (email !== undefined) {
      updateFields.push('email = ?');
      updateValues.push(email);
    }
    if (phone !== undefined) {
      updateFields.push('phone = ?');
      updateValues.push(phone);
    }
    if (address !== undefined) {
      updateFields.push('address = ?');
      updateValues.push(address);
    }
    if (plan !== undefined) {
      updateFields.push('plan = ?');
      updateValues.push(plan);
    }
    if (status !== undefined) {
      updateFields.push('status = ?');
      updateValues.push(status);
    }
    if (payment_status !== undefined) {
      updateFields.push('payment_status = ?');
      updateValues.push(payment_status);
    }
    if (amount !== undefined) {
      updateFields.push('amount = ?');
      updateValues.push(amount);
    }

    if (updateFields.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    updateValues.push(customerId);
    const query = `UPDATE cabel_customers SET ${updateFields.join(', ')} WHERE id = ?`;
    const [result] = await pool.execute(query, updateValues);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    res.json({ id: customerId, message: 'Customer updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

async function updatePaymentStatus(req, res) {
  const customerId = req.params.id;
  const { payment_status } = req.body;

  if (!customerId) return res.status(400).json({ error: 'Customer ID is required' });
  if (!payment_status) return res.status(400).json({ error: 'Payment status is required' });

  try {
    const [result] = await pool.execute(
      'UPDATE cabel_customers SET payment_status = ? WHERE id = ?',
      [payment_status, customerId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    res.json({ id: customerId, payment_status: payment_status, message: 'Payment status updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

module.exports = { listCustomers, createCustomer, listInvoices, updateCustomer, updatePaymentStatus, summary };

