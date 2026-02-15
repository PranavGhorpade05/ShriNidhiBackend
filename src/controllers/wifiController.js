const pool = require('../db');

async function listCustomers(req, res) {
  try {
    const [rows] = await pool.execute('SELECT * FROM wifi_customers ORDER BY id DESC');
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
    connection_type,
    email,
    city,
    address,
    contact_number,
    zone_name,
    plan_id,
    plan_name,
    registration_date,
    renew_date,
    expiry_date,
    status,
    amount,
    bandwidth,
    connected_on
  } = req.body;

  if (!name) return res.status(400).json({ error: 'Missing required field: name' });
  try {
    const [result] = await pool.execute(
      `INSERT INTO wifi_customers
        (mac_address, name, connection_type, email, city, address, contact_number, zone_name, plan_id, plan_name, registration_date, renew_date, expiry_date, status, amount, bandwidth, connected_on)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      [
        mac_address || null,
        name,
        connection_type || null,
        email || null,
        city || null,
        address || null,
        contact_number || null,
        zone_name || null,
        plan_id || null,
        plan_name || null,
        registration_date || null,
        renew_date || null,
        expiry_date || null,
        status || 'active',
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
  if (!name || !price) return res.status(400).json({ error: 'Missing fields' });
  try {
    const [result] = await pool.execute('INSERT INTO wifi_plans (name,speed,price) VALUES (?,?,?)', [name, speed || null, price]);
    res.status(201).json({ id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

async function summary(req, res) {
  try {
    const [[{ totalCustomers }]] = await pool.query('SELECT COUNT(*) AS totalCustomers FROM wifi_customers');
    const [[{ activeCustomers }]] = await pool.query("SELECT COUNT(*) AS activeCustomers FROM wifi_customers WHERE status = 'active'");
    const [[{ totalRevenue }]] = await pool.query('SELECT IFNULL(SUM(amount),0) AS totalRevenue FROM wifi_payments');
    const [[{ plansCount }]] = await pool.query('SELECT COUNT(*) AS plansCount FROM wifi_plans');
    res.json({ totalCustomers: Number(totalCustomers), activeCustomers: Number(activeCustomers), totalRevenue: Number(totalRevenue), plansCount: Number(plansCount) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

module.exports = { listCustomers, createCustomer, listPlans, createPlan, summary };

