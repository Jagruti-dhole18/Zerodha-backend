const express = require('express');
const router = express.Router();
const { verifyToken } = require('../utils/auth');
const auditController = require('../controllers/auditController');

router.get('/audit-logs', verifyToken, auditController.getAuditLogs);

module.exports = router;
