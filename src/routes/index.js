const express = require('express');
const router = express.Router();

const authRoutes = require('./auth');
const cabelRoutes = require('./cabel');
const wifiRoutes = require('./wifi');

router.get('/health', (req, res) => res.json({ status: 'ok' }));

router.use('/auth', authRoutes);
router.use('/cabel', cabelRoutes);
router.use('/wifi', wifiRoutes);

module.exports = router;
