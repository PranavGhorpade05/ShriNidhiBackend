-- Simple users table
CREATE DATABASE IF NOT EXISTS shri_db;
USE shri_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Cabel-specific tables
CREATE TABLE IF NOT EXISTS cabel_customers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_code VARCHAR(100) NOT NULL UNIQUE,
  name VARCHAR(200) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(50),
  address TEXT,
  plan VARCHAR(100),
  connected_on DATE,
  status ENUM('Active','Inactive','Suspended','Pending') DEFAULT 'Active',
  payment_status ENUM('Completed','Pending') DEFAULT 'Pending',
  amount DECIMAL(10,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS cabel_invoices (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_id INT NOT NULL,
  invoice_month VARCHAR(20) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  paid TINYINT(1) DEFAULT 0,
  paid_at DATETIME,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES cabel_customers(id) ON DELETE CASCADE
);

-- Wifi-specific tables
CREATE TABLE IF NOT EXISTS wifi_customers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  mac_address VARCHAR(100),
  name VARCHAR(200) NOT NULL,
  email VARCHAR(255),
  connection_type VARCHAR(50),
  city VARCHAR(100),
  address TEXT,
  contact_number VARCHAR(50),
  zone_name VARCHAR(100),
  plan_name VARCHAR(100),
  registration_date DATE,
  renew_date DATE,
  expiry_date DATE,
  status ENUM('Active','Inactive','Suspended','Pending') DEFAULT 'Active',
  payment_status ENUM('Completed','Pending') DEFAULT 'Pending',
  amount DECIMAL(10,2),
  bandwidth VARCHAR(50),
  connected_on DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS wifi_plans (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  speed VARCHAR(50),
  price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS wifi_payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_id INT NOT NULL,
  plan_id INT,
  amount DECIMAL(10,2) NOT NULL,
  paid_at DATETIME DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES wifi_customers(id) ON DELETE CASCADE,
  FOREIGN KEY (plan_id) REFERENCES wifi_plans(id) ON DELETE SET NULL
);
