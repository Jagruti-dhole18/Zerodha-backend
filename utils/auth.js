const jwt = require("jsonwebtoken");
const { AuditLogModel } = require("../model/AuditLogModel.js");

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production";

const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

const auditLog = async (userId, action, resource, resourceId, details, status = 'Success', errorMessage = null) => {
  try {
    await AuditLogModel.create({
      userId,
      action,
      resource,
      resourceId,
      details,
      status,
      errorMessage,
    });
  } catch (err) {
    console.error('Audit logging failed:', err.message);
  }
};

module.exports = { verifyToken, auditLog, JWT_SECRET };
