const express = require('express');
const router = express.Router();

const authRoutes = require('./auth');
const ordersRoutes = require('./orders');
const holdingsRoutes = require('./holdings');
const watchlistRoutes = require('./watchlist');
const positionsRoutes = require('./positions');
const profileRoutes = require('./profile');
const auditRoutes = require('./audit');

router.use('/', authRoutes);
router.use('/', ordersRoutes);
router.use('/', holdingsRoutes);
router.use('/', watchlistRoutes);
router.use('/', positionsRoutes);
router.use('/', profileRoutes);
router.use('/', auditRoutes);

// simple healthcheck
router.get('/', (req, res) => {
  res.json({ message: 'Zerodha API Server running' });
});

module.exports = router;
