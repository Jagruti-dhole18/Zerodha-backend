const express = require('express');
const router = express.Router();
const { verifyToken } = require('../utils/auth');
const watchlistController = require('../controllers/watchlistController');

router.post('/watchlist', verifyToken, watchlistController.createWatchlistItem);
router.get('/watchlist', verifyToken, watchlistController.getWatchlist);
router.patch('/watchlist/:id', verifyToken, watchlistController.updateWatchlistItem);
router.delete('/watchlist/:id', verifyToken, watchlistController.deleteWatchlistItem);

module.exports = router;
