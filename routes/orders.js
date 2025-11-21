const express = require('express');
const router = express.Router();
const { verifyToken } = require('../utils/auth');
const ordersController = require('../controllers/ordersController');

router.post('/orders', verifyToken, ordersController.createOrder);
router.get('/orders', verifyToken, ordersController.getOrders);
router.get('/orders/:id', verifyToken, ordersController.getOrderById);
router.patch('/orders/:id', verifyToken, ordersController.updateOrder);
router.delete('/orders/:id', verifyToken, ordersController.deleteOrder);

// legacy / alternative endpoints present in original file
router.post('/newOrder', verifyToken, ordersController.newOrder);
router.get('/allOrders', verifyToken, ordersController.allOrders);

module.exports = router;
