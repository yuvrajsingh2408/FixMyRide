const AuditLog = require('../models/AuditLog');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * Log System Actions helper
 */
const logSystemAction = async ({ userId, action, details, ipAddress, userAgent }) => {
  try {
    const log = new AuditLog({
      actor: userId,
      action,
      details,
      ipAddress,
      userAgent
    });
    await log.save();
    return log;
  } catch (error) {
    console.error('Failed to save audit log:', error);
  }
};

/**
 * Query audit logs with advanced searches, filter operations, and paginations
 */
const getAuditLogs = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search, action, actorId } = req.query;
    const query = {};

    if (action) query.action = action;
    if (actorId) query.actor = actorId;
    if (search) {
      query.details = { $regex: search, $options: 'i' };
    }

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const logs = await AuditLog.find(query)
      .populate('actor', 'name email role')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await AuditLog.countDocuments(query);

    return successResponse(res, 'Audit logs retrieved successfully.', {
      logs,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Export audit log history in CSV format
 */
const exportAuditLogs = async (req, res, next) => {
  try {
    const logs = await AuditLog.find({})
      .populate('actor', 'name email role')
      .sort({ createdAt: -1 });

    let csvContent = 'ID,Actor Name,Actor Email,Role,Action,Details,IP Address,Timestamp\n';

    logs.forEach(log => {
      const actorName = log.actor ? log.actor.name.replace(/,/g, ' ') : 'System';
      const actorEmail = log.actor ? log.actor.email : 'N/A';
      const actorRole = log.actor ? log.actor.role : 'N/A';
      const details = log.details.replace(/,/g, ' ');
      csvContent += `${log._id},${actorName},${actorEmail},${actorRole},${log.action},${details},${log.ipAddress || 'N/A'},${log.createdAt.toISOString()}\n`;
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=audit_logs_export.csv');
    return res.status(200).send(csvContent);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  logSystemAction,
  getAuditLogs,
  exportAuditLogs
};
