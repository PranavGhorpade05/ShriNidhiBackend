const express = require('express');
const router = express.Router();
const controller = require('../controllers/wifiController');

router.get('/summary', controller.summary);
router.get('/customers', controller.listCustomers);
router.post('/customers', controller.createCustomer);
router.put('/customers/:id', controller.updateCustomer);
router.patch('/customers/:id/payment-status', controller.updatePaymentStatus);
router.get('/plans', controller.listPlans);
router.post('/plans', controller.createPlan);

module.exports = router;
