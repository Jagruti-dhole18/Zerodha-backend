const express = require('express');
const router = express.Router();
const { verifyToken } = require('../utils/auth');
const authController = require('../controllers/authController');

router.post('/signup', authController.signup);
router.post('/login', authController.login);
router.get('/verify', verifyToken, authController.verify);

module.exports = router;
