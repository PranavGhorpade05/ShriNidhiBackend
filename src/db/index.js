const mysql = require('mysql2/promise');
const { db } = require('../config');

const pool = mysql.createPool({
  host: db.host,
  user: db.user,
  port: db.port || 3306,
  password: db.password,
  database: db.database,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;
