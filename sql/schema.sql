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
  address TEXT,
  phone VARCHAR(50),
  plan VARCHAR(100),
  connected_on DATE,
  status ENUM('active','inactive','suspended') DEFAULT 'active',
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
  mac_address VARCHAR(100) NOT NULL UNIQUE,
  name VARCHAR(200) NOT NULL,
  location VARCHAR(255),
  phone VARCHAR(50),
  plan_id INT,
  connected_on DATE,
  status ENUM('active','inactive','suspended') DEFAULT 'active',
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
