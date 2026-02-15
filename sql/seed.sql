-- Seed sample data for cabel
USE shri_db;

-- Seed sample data for cabel
USE shri_db;

-- customers
INSERT INTO cabel_customers (customer_code, name, address, phone, plan, connected_on)
VALUES
	('CABL001','Ramesh Kumar','Area 1, Block A','9999999999','Basic', '2024-01-15'),
	('CABL002','Suresh Patel','Area 2, Block B','9888888888','Professional','2024-02-20'),
	('CABL003','Meena Roy','Area 4, Block D','9777777777','Enterprise','2024-03-10'),
	('CABL004','Karan Verma','Area 5, Block E','9666666666','Basic','2025-05-12');

-- invoices (some paid, some unpaid)
INSERT INTO cabel_invoices (customer_id, invoice_month, amount, paid, paid_at)
VALUES
	(1,'2026-01',500.00,0,NULL),
	(1,'2025-12',500.00,1,'2025-12-05 10:12:00'),
	(2,'2026-01',1200.00,0,NULL),
	(3,'2026-01',2500.00,1,'2026-01-10 15:30:00'),
	(4,'2025-11',200.00,1,'2025-11-20 09:00:00');

-- Seed sample data for wifi
-- plans
INSERT INTO wifi_plans (name,speed,price) VALUES
	('Home 20Mbps','20Mbps',599.00),
	('Home 50Mbps','50Mbps',999.00),
	('Home 100Mbps','100Mbps',1499.00);

-- customers (plan_id refers to the wifi_plans inserted above)
INSERT INTO wifi_customers (mac_address,name,location,phone,plan_id,connected_on)
VALUES
	('AA:BB:CC:DD:EE:01','Sita Devi','Zone 3','8888888888',1,'DHCP','sita@example.com','Zone 3','Zone 3, Block A','8888888888','Zone 3','2025-06-01','2026-06-01','2027-06-01','Active',599.00,'20Mbps','2025-06-01'),
	('AA:BB:CC:DD:EE:02','Aman Gupta','Central Park','8777777777',2,'PPPoE','aman@example.com','Central Park','Central Park, Lane 2','8777777777','Central Park','2025-07-10','2026-07-10','2027-07-10','Pending',999.00,'50Mbps','2025-07-10'),
	('AA:BB:CC:DD:EE:03','Rina Shah','Lakeview','8666666666',3,'Static','rina@example.com','Lakeview','Lakeview Road','8666666666','Lakeview','2025-08-05','2026-08-05','2027-08-05','Active',1499.00,'100Mbps','2025-08-05');

-- payments
INSERT INTO wifi_payments (customer_id,plan_id,amount,paid_at)
VALUES
	(1,1,599.00,'2025-06-02 11:00:00'),
	(2,2,999.00,NULL),
	(3,3,1499.00,'2025-08-10 14:45:00');

