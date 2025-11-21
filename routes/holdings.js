const express = require('express');
const router = express.Router();
const { verifyToken } = require('../utils/auth');
const holdingsController = require('../controllers/holdingsController');

router.get('/holdings', holdingsController.getPublicHoldings);
router.get('/holdings/summary', verifyToken, holdingsController.getHoldingsSummary);
router.patch('/holdings/:id', verifyToken, holdingsController.updateHolding);
router.get('/allHoldings', holdingsController.getPublicHoldings);

module.exports = router;
