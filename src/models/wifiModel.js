const pool = require('../db');

async function getAllCustomers() {
  const [rows] = await pool.execute('SELECT * FROM wifi_customers ORDER BY id DESC');
  return rows;
}

async function getAllPlans() {
  const [rows] = await pool.execute('SELECT * FROM wifi_plans');
  return rows;
}

async function addCustomer(data) {
  const {
    mac_address,
    name,
    connection_type,
    email,
    city,
    address,
    contact_number,
    zone_name,
    plan_name,
    registration_date,
    renew_date,
    expiry_date,
    status,
    amount,
    bandwidth,
    payment_status,
    connected_on
  } = data;

  const [result] = await pool.execute(
    `INSERT INTO wifi_customers
      (mac_address, name, connection_type, email, city, address, contact_number, zone_name, plan_name, registration_date, renew_date, expiry_date, status, amount, bandwidth, payment_status, connected_on)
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
      plan_name || null,
      registration_date || null,
      renew_date || null,
      expiry_date || null,
      status || 'Active',
      amount || null,
      bandwidth || null,
      payment_status || 'Pending',
      connected_on || registration_date || null
    ]
  );
  return result.insertId;
}

async function addPlan(data) {
  const { name, speed, price } = data;
  const [result] = await pool.execute('INSERT INTO wifi_plans (name,speed,price) VALUES (?,?,?)', [name, speed || null, price]);
  return result.insertId;
}

module.exports = { getAllCustomers, getAllPlans, addCustomer, addPlan };
