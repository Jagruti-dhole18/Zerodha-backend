const { HoldingsModel } = require('../model/HoldingsModel');
const { validatePagination } = require('../utils/validation');
const { auditLog } = require('../utils/auth');

async function getPublicHoldings(req, res) {
  try {
    const holdings = await HoldingsModel.find({});
    res.json(holdings);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching holdings' });
  }
}

async function getHoldingsSummary(req, res) {
  try {
    const holdings = await HoldingsModel.find({ userId: req.user.id });

    const summary = holdings.reduce(
      (acc, h) => {
        const investedValue = h.avg * h.qty;
        const currentValue = h.price * h.qty;
        const pnl = currentValue - investedValue;

        acc.totalInvested += investedValue;
        acc.totalCurrent += currentValue;
        acc.totalPnL += pnl;
        acc.count += 1;

        return acc;
      },
      { totalInvested: 0, totalCurrent: 0, totalPnL: 0, count: 0 }
    );

    await auditLog(req.user.id, 'READ', 'Holding', null, { type: 'summary' });
    res.json(summary);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching holdings summary' });
  }
}

async function updateHolding(req, res) {
  try {
    const { price } = req.body;
    if (!price || typeof price !== 'number' || price < 0) {
      return res.status(400).json({ message: 'Valid price required' });
    }

    const holding = await HoldingsModel.findOne({ _id: req.params.id, userId: req.user.id });
    if (!holding) {
      return res.status(404).json({ message: 'Holding not found' });
    }

    holding.price = price;
    await holding.save();
    await auditLog(req.user.id, 'UPDATE', 'Holding', req.params.id, { price });
    res.json({ message: 'Holding updated', holding });
  } catch (err) {
    res.status(500).json({ message: 'Error updating holding' });
  }
}

module.exports = {
  getPublicHoldings,
  getHoldingsSummary,
  updateHolding,
};
