const { AuditLogModel } = require('../model/AuditLogModel');
const { validatePagination } = require('../utils/validation');

async function getAuditLogs(req, res) {
  try {
    const { page = 1, limit = 20 } = req.query;
    const { page: p, limit: l } = validatePagination(page, limit);

    const logs = await AuditLogModel.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(l)
      .skip((p - 1) * l);

    const total = await AuditLogModel.countDocuments({ userId: req.user.id });

    res.json({
      data: logs,
      pagination: {
        page: p,
        limit: l,
        total,
        pages: Math.ceil(total / l),
      },
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching audit logs' });
  }
}

module.exports = {
  getAuditLogs,
};
