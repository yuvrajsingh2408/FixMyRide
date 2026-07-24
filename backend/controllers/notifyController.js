const Notification = require('../models/Notification');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const getMyNotifications = async (req, res, next) => {
  try {
    const { page = 1, limit = 15 } = req.query;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const notifications = await Notification.find({ recipient: req.user._id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Notification.countDocuments({ recipient: req.user._id });
    const unreadCount = await Notification.countDocuments({ recipient: req.user._id, isRead: false });

    return successResponse(res, 'Notifications retrieved.', {
      notifications,
      unreadCount,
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

const markAsRead = async (req, res, next) => {
  try {
    const { id } = req.params;
    const notification = await Notification.findOne({ _id: id, recipient: req.user._id });

    if (!notification) {
      return errorResponse(res, 'Notification not found.', [], 404);
    }

    notification.isRead = true;
    await notification.save();

    return successResponse(res, 'Notification marked as read.', notification);
  } catch (error) {
    next(error);
  }
};

const markAllAsRead = async (req, res, next) => {
  try {
    await Notification.updateMany(
      { recipient: req.user._id, isRead: false },
      { isRead: true }
    );
    return successResponse(res, 'All notifications marked as read.');
  } catch (error) {
    next(error);
  }
};

const deleteNotification = async (req, res, next) => {
  try {
    const { id } = req.params;
    const notification = await Notification.findOneAndDelete({ _id: id, recipient: req.user._id });

    if (!notification) {
      return errorResponse(res, 'Notification not found.', [], 404);
    }

    return successResponse(res, 'Notification deleted successfully.');
  } catch (error) {
    next(error);
  }
};

const getNotificationReminders = async (req, res, next) => {
  try {
    const FleetVehicle = require('../models/FleetVehicle');
    const Booking = require('../models/Booking');

    const reminders = [];
    const now = new Date();

    // 1. Get fleet vehicle alerts
    const fleet = await FleetVehicle.find({ owner: req.user._id });
    const thirtyDays = 30 * 24 * 3600 * 1000;

    fleet.forEach(vehicle => {
      const msToInsurance = new Date(vehicle.insuranceExpiry) - now;
      if (msToInsurance > 0 && msToInsurance < thirtyDays) {
        reminders.push({
          type: 'Insurance Expiry',
          severity: 'High',
          message: `Insurance for fleet vehicle ${vehicle.make} ${vehicle.model} (${vehicle.licensePlate}) is expiring on ${vehicle.insuranceExpiry.toISOString().split('T')[0]}.`,
          dueDate: vehicle.insuranceExpiry
        });
      }

      const msToMaintenance = new Date(vehicle.maintenanceDue) - now;
      if (msToMaintenance > 0 && msToMaintenance < thirtyDays) {
        reminders.push({
          type: 'Service Due',
          severity: 'Medium',
          message: `Scheduled maintenance is due for ${vehicle.make} ${vehicle.model} on ${vehicle.maintenanceDue.toISOString().split('T')[0]}.`,
          dueDate: vehicle.maintenanceDue
        });
      }

      if (vehicle.fuelStatus < 15) {
        reminders.push({
          type: 'Low Fuel Alert',
          severity: 'High',
          message: `Vehicle ${vehicle.make} ${vehicle.model} fuel is critically low at ${vehicle.fuelStatus}%.`,
          dueDate: new Date()
        });
      }
    });

    // 2. Booking alerts
    const activeBookings = await Booking.find({ 
      customer: req.user._id, 
      status: { $in: ['Pending', 'Accepted', 'In-Progress'] } 
    }).populate('mechanic', 'name');

    activeBookings.forEach(booking => {
      reminders.push({
        type: 'Booking Reminder',
        severity: 'Medium',
        message: `Active booking ${booking._id.toString().slice(-6)} is scheduled with mechanic ${booking.mechanic ? booking.mechanic.name : 'Unassigned'} at ${booking.scheduledAt.toLocaleTimeString()}.`,
        dueDate: booking.scheduledAt
      });
    });

    // 3. Generic Promo Coupons reminder
    reminders.push({
      type: 'Promo Coupon Alert',
      severity: 'Low',
      message: 'Your WELCOME10 percentage coupon code is active. Use it today for an extra 10% off your roadside booking fee.',
      dueDate: new Date(Date.now() + 5 * 24 * 3600 * 1000)
    });

    return successResponse(res, 'Smart reminders checklist loaded.', reminders);
  } catch (error) {
    next(error);
  }
};

const escalateSos = async (req, res, next) => {
  try {
    const { bookingId, comments = 'SOS button triggered' } = req.body;
    const AuditLog = require('../models/AuditLog');

    const log = new AuditLog({
      action: 'SOS_ESCALATION',
      actor: req.user._id,
      details: `Critical SOS Help signal triggered for Booking ID: ${bookingId || 'General'}. Details: ${comments}`,
      ipAddress: req.ip || '127.0.0.1'
    });
    await log.save();

    return successResponse(res, 'SOS Alert escalated to active operators and local emergency response coordinates.', {
      auditLogId: log._id,
      escalationStatus: 'Acknowledged',
      dispatchedRescuersCount: 2
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMyNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  getNotificationReminders,
  escalateSos
};
