const express = require('express');
const router = express.Router();
const { verifyToken } = require('../utils/auth');
const positionsController = require('../controllers/positionsController');

router.get('/positions', verifyToken, positionsController.getPositions);
router.get('/allPositions', verifyToken, positionsController.getPositions);

module.exports = router;
