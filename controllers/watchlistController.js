const { WatchlistModel } = require('../model/WatchlistModel');
const { validateWatchlist } = require('../utils/validation');
const { auditLog } = require('../utils/auth');

async function createWatchlistItem(req, res) {
  try {
    const { stockSymbol, stockName, currentPrice } = req.body;
    const errors = validateWatchlist({ stockSymbol, currentPrice });

    if (errors.length > 0) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }

    const existing = await WatchlistModel.findOne({
      userId: req.user.id,
      stockSymbol: stockSymbol.toUpperCase(),
    });

    if (existing) {
      return res.status(400).json({ message: 'Stock already in watchlist' });
    }

    const watchlist = await WatchlistModel.create({
      userId: req.user.id,
      stockSymbol: stockSymbol.toUpperCase(),
      stockName,
      currentPrice,
    });

    await auditLog(req.user.id, 'CREATE', 'Watchlist', watchlist._id, { stockSymbol });
    res.status(201).json({ message: 'Added to watchlist', watchlist });
  } catch (err) {
    res.status(500).json({ message: 'Error adding to watchlist' });
  }
}

async function getWatchlist(req, res) {
  try {
    const watchlist = await WatchlistModel.find({ userId: req.user.id }).sort({ createdAt: -1 });
    await auditLog(req.user.id, 'READ', 'Watchlist', null, {});
    res.json(watchlist);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching watchlist' });
  }
}

async function updateWatchlistItem(req, res) {
  try {
    const { currentPrice, priceChange, percentChange } = req.body;

    const watchlist = await WatchlistModel.findOne({ _id: req.params.id, userId: req.user.id });
    if (!watchlist) {
      return res.status(404).json({ message: 'Watchlist item not found' });
    }

    if (currentPrice !== undefined) watchlist.currentPrice = currentPrice;
    if (priceChange !== undefined) watchlist.priceChange = priceChange;
    if (percentChange !== undefined) watchlist.percentChange = percentChange;

    await watchlist.save();
    await auditLog(req.user.id, 'UPDATE', 'Watchlist', req.params.id, { currentPrice });
    res.json({ message: 'Watchlist updated', watchlist });
  } catch (err) {
    res.status(500).json({ message: 'Error updating watchlist' });
  }
}

async function deleteWatchlistItem(req, res) {
  try {
    const watchlist = await WatchlistModel.findOne({ _id: req.params.id, userId: req.user.id });
    if (!watchlist) {
      return res.status(404).json({ message: 'Watchlist item not found' });
    }

    await WatchlistModel.deleteOne({ _id: req.params.id });
    await auditLog(req.user.id, 'DELETE', 'Watchlist', req.params.id, {});
    res.json({ message: 'Removed from watchlist' });
  } catch (err) {
    res.status(500).json({ message: 'Error removing from watchlist' });
  }
}

module.exports = {
  createWatchlistItem,
  getWatchlist,
  updateWatchlistItem,
  deleteWatchlistItem,
};
