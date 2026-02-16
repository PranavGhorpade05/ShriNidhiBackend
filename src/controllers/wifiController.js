const pool = require('../db');

// Helper function to check if expiry date is within 3 days
function isExpiryWithin3Days(expiryDate) {
  if (!expiryDate) return false;
  const today = new Date();
  const expiry = new Date(expiryDate);
  const daysUntilExpiry = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
  return daysUntilExpiry > 0 && daysUntilExpiry <= 3;
}

async function listCustomers(req, res) {
  try {
    let [rows] = await pool.execute('SELECT * FROM wifi_customers ORDER BY id DESC');

    // Check expiry dates and update status to 'Pending' if within 3 days
    for (const customer of rows) {
      if (isExpiryWithin3Days(customer.expiry_date) && customer.status !== 'Pending') {
        await pool.execute(
          'UPDATE wifi_customers SET status = ? WHERE id = ?',
          ['Pending', customer.id]
        );
        customer.status = 'Pending'; // Update in-memory for response
      }
    }

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

async function createCustomer(req, res) {
  const {
    mac_address,
    name,
    email,
    connection_type,
    city,
    address,
    contact_number,
    zone_name,
    plan_name,
    registration_date,
    renew_date,
    expiry_date,
    status,
    payment_status,
    amount,
    bandwidth,
    connected_on
  } = req.body;

  if (!name) return res.status(400).json({ error: 'Missing required field: name' });
  try {
    const [result] = await pool.execute(
      `INSERT INTO wifi_customers
        (mac_address, name, email, connection_type, city, address, contact_number, zone_name, plan_name, registration_date, renew_date, expiry_date, status, payment_status, amount, bandwidth, connected_on)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      [
        mac_address || null,
        name,
        email || null,
        connection_type || null,
        city || null,
        address || null,
        contact_number || null,
        zone_name || null,
        plan_name || null,
        registration_date || null,
        renew_date || null,
        expiry_date || null,
        status || 'Active',
        payment_status || 'Pending',
        amount || null,
        bandwidth || null,
        connected_on || registration_date || null
      ]
    );
    res.status(201).json({ id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

async function listPlans(req, res) {
  try {
    const [rows] = await pool.execute('SELECT * FROM wifi_plans ORDER BY price');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

async function createPlan(req, res) {
  const { name, speed, price } = req.body;
  if (!name || !price) return res.status(400).json({ error: 'Missing fields: name and price required' });
  try {
    const [result] = await pool.execute('INSERT INTO wifi_plans (name, speed, price) VALUES (?,?,?)', [name, speed || null, price]);
    res.status(201).json({ id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

async function updateCustomer(req, res) {
  const customerId = req.params.id;
  const {
    plan_name,
    renew_date,
    expiry_date,
    status
  } = req.body;

  if (!customerId) return res.status(400).json({ error: 'Customer ID is required' });

  try {
    // Build update query dynamically based on provided fields
    const updateFields = [];
    const updateValues = [];

    if (plan_name !== undefined) {
      updateFields.push('plan_name = ?');
      updateValues.push(plan_name);
    }
    if (renew_date !== undefined) {
      updateFields.push('renew_date = ?');
      updateValues.push(renew_date);
    }
    if (expiry_date !== undefined) {
      updateFields.push('expiry_date = ?');
      updateValues.push(expiry_date);
    }
    if (status !== undefined) {
      updateFields.push('status = ?');
      updateValues.push(status);
    }

    if (updateFields.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    updateValues.push(customerId);

    const query = `UPDATE wifi_customers SET ${updateFields.join(', ')} WHERE id = ?`;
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

async function updatePaymentStatus(req, res){
  const customerId = req.params.id;
  const { payment_status } = req.body;

  if (!customerId) return res.status(400).json({ error: 'Customer ID is required' });
  if (!payment_status) return res.status(400).json({ error: 'Payment status is required' });

  try {
    const [result] = await pool.execute(
      'UPDATE wifi_customers SET payment_status = ? WHERE id = ?',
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

async function summary(req, res) {
  try {
    const [[{ totalCustomers }]] = await pool.query('SELECT COUNT(*) AS totalCustomers FROM wifi_customers');
    const [[{ activeCustomers }]] = await pool.query("SELECT COUNT(*) AS activeCustomers FROM wifi_customers WHERE status = 'Active'");
    const [[{ totalRevenue }]] = await pool.query('SELECT IFNULL(SUM(amount),0) AS totalRevenue FROM wifi_customers WHERE payment_status = "Completed"');
    const [[{ plansCount }]] = await pool.query('SELECT COUNT(*) AS plansCount FROM wifi_plans');
    res.json({
      totalCustomers: Number(totalCustomers),
      activeCustomers: Number(activeCustomers),
      totalRevenue: Number(totalRevenue),
      plansCount: Number(plansCount)
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

module.exports = { listCustomers, createCustomer, listPlans, createPlan, updateCustomer, updatePaymentStatus, summary };

