-- -- Seed sample data for cabel
-- USE shri_db;

-- -- Seed sample data for cabel
-- USE shri_db;

-- -- customers
-- INSERT INTO cabel_customers (customer_code, name, address, phone, plan, connected_on)
-- VALUES
-- 	('CABL001','Ramesh Kumar','Area 1, Block A','9999999999','Basic', '2024-01-15'),
-- 	('CABL002','Suresh Patel','Area 2, Block B','9888888888','Professional','2024-02-20'),
-- 	('CABL003','Meena Roy','Area 4, Block D','9777777777','Enterprise','2024-03-10'),
-- 	('CABL004','Karan Verma','Area 5, Block E','9666666666','Basic','2025-05-12');

-- -- invoices (some paid, some unpaid)
-- INSERT INTO cabel_invoices (customer_id, invoice_month, amount, paid, paid_at)
-- VALUES
-- 	(1,'2026-01',500.00,0,NULL),
-- 	(1,'2025-12',500.00,1,'2025-12-05 10:12:00'),
-- 	(2,'2026-01',1200.00,0,NULL),
-- 	(3,'2026-01',2500.00,1,'2026-01-10 15:30:00'),
-- 	(4,'2025-11',200.00,1,'2025-11-20 09:00:00');

-- -- Seed sample data for wifi
-- -- plans
-- INSERT INTO wifi_plans (name,speed,price) VALUES
-- 	('Home 20Mbps','20Mbps',599.00),
-- 	('Home 50Mbps','50Mbps',999.00),
-- 	('Home 100Mbps','100Mbps',1499.00);

-- -- customers (plan_id refers to the wifi_plans inserted above)
-- INSERT INTO wifi_customers (mac_address,name,location,phone,plan_id,connected_on)
-- VALUES
-- 	('AA:BB:CC:DD:EE:01','Sita Devi','Zone 3','8888888888',1,'DHCP','sita@example.com','Zone 3','Zone 3, Block A','8888888888','Zone 3','2025-06-01','2026-06-01','2027-06-01','Active',599.00,'20Mbps','2025-06-01'),
-- 	('AA:BB:CC:DD:EE:02','Aman Gupta','Central Park','8777777777',2,'PPPoE','aman@example.com','Central Park','Central Park, Lane 2','8777777777','Central Park','2025-07-10','2026-07-10','2027-07-10','Pending',999.00,'50Mbps','2025-07-10'),
-- 	('AA:BB:CC:DD:EE:03','Rina Shah','Lakeview','8666666666',3,'Static','rina@example.com','Lakeview','Lakeview Road','8666666666','Lakeview','2025-08-05','2026-08-05','2027-08-05','Active',1499.00,'100Mbps','2025-08-05');

-- -- payments
-- INSERT INTO wifi_payments (customer_id,plan_id,amount,paid_at)
-- VALUES
-- 	(1,1,599.00,'2025-06-02 11:00:00'),
-- 	(2,2,999.00,NULL),
-- 	(3,3,1499.00,'2025-08-10 14:45:00');




USE shri_db;

-- =========================
-- CABEL DATA
-- =========================

-- customers
INSERT INTO cabel_customers 
(customer_code, name, email, phone, address, plan, connected_on, status, payment_status, amount)
VALUES
('CABL001','Rajesh Kumar','rajesh@example.com','9876543210','Area 1, Block A','Professional','2024-01-15','Active','Completed',500),
('CABL002','Suresh Patel','suresh@example.com','9888888888','Area 2, Block B','Professional','2024-02-20','Active','Pending',500),
('CABL003','Meena Roy','meena@example.com','9777777777','Area 4, Block D','Enterprise','2024-03-10','Active','Completed',1200),
('CABL004','Karan Verma','karan@example.com','9666666666','Area 5, Block E','Basic','2025-05-12','Inactive','Completed',200);

-- invoices
INSERT INTO cabel_invoices 
(customer_id, invoice_month, amount, paid, paid_at)
VALUES
(1,'2026-01',500.00,0,NULL),
(1,'2025-12',500.00,1,'2025-12-05 10:12:00'),
(2,'2026-01',500.00,0,NULL),
(3,'2026-01',1200.00,1,'2026-01-10 15:30:00'),
(4,'2025-11',200.00,1,'2025-11-20 09:00:00');


-- =========================
-- WIFI DATA
-- =========================

-- plans
INSERT INTO wifi_plans (name, speed, price) VALUES
('Standard','50 Mbps',400.00),
('Premium','100 Mbps',800.00),
('Elite','500 Mbps',1500.00);

-- customers
INSERT INTO wifi_customers 
(mac_address, name, email, connection_type, city, address, contact_number, zone_name, plan_name, registration_date, renew_date, expiry_date, status, payment_status, amount, bandwidth, connected_on)
VALUES
('AA:BB:CC:DD:EE:01','Priya Singh','priya@example.com','DHCP','Delhi','Zone 3, Block A','9876543211','Zone 3','Premium','2024-02-20','2025-02-20','2026-02-20','Active','Pending',800.00,'100 Mbps','2024-02-20'),
('AA:BB:CC:DD:EE:02','Aman Gupta','aman@example.com','PPPoE','Mumbai','Central Park, Lane 2','8777777777','Central Park','Standard','2024-06-10','2025-06-10','2026-06-10','Active','Completed',400.00,'50 Mbps','2024-06-10'),
('AA:BB:CC:DD:EE:03','Rina Shah','rina@example.com','Static','Bangalore','Lakeview Road','8666666666','Lakeview','Elite','2024-08-05','2025-08-05','2026-08-05','Active','Completed',1500.00,'500 Mbps','2024-08-05');

-- payments
INSERT INTO wifi_payments 
(customer_id, plan_id, amount, paid_at)
VALUES
(2,1,400.00,'2024-06-10 11:00:00'),
(3,3,1500.00,'2024-08-10 14:45:00');
