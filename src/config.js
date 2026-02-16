const dotenv = require('dotenv');
dotenv.config();

module.exports = {
  db: {
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root',
    database: process.env.DB_NAME || 'shri_db',
  },
  jwtSecret: process.env.JWT_SECRET || 'change_this_secret',
  port: process.env.PORT || 4000,
};
