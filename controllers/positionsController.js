const { PositionsModel } = require('../model/PositionsModel');
const { auditLog } = require('../utils/auth');

async function getPositions(req, res) {
  try {
    const positions = await PositionsModel.find({ userId: req.user.id });
    await auditLog(req.user.id, 'READ', 'Position', null, {});
    res.json(positions);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching positions' });
  }
}

module.exports = {
  getPositions,
};
