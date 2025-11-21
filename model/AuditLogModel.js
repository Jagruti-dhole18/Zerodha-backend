const { model } = require("mongoose");
const { AuditLogSchema } = require("../schemas/AuditLogSchema.js");

const AuditLogModel = model("AuditLog", AuditLogSchema);
module.exports = { AuditLogModel };
