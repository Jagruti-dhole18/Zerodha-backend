const express = require('express');
const router = express.Router();
const { verifyToken } = require('../utils/auth');
const profileController = require('../controllers/profileController');

router.get('/profile', verifyToken, profileController.getProfile);
router.patch('/profile', verifyToken, profileController.updateProfile);

module.exports = router;
