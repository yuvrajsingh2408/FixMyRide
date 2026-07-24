const EventEmitter = require('events');

class EventBusService extends EventEmitter {
  constructor() {
    super();
    // Set max listeners to avoid memory leak warnings
    this.setMaxListeners(50);
  }

  /**
   * Dispatch system operations events
   * @param {string} eventName - name of the event
   * @param {object} payload - event payload data
   */
  emitEvent(eventName, payload = {}) {
    const enrichedPayload = {
      ...payload,
      timestamp: new Date(),
      eventId: `evt_${Math.random().toString(36).substr(2, 9)}`
    };

    console.log(`[EventBus] Dispatched event: ${eventName} (${enrichedPayload.eventId})`);
    
    // Broadcast via standard EventEmitter
    this.emit(eventName, enrichedPayload);

    // Also support custom hooks or integrations (e.g. logging to database, webhook dispatches)
    this.auditLogEvent(eventName, enrichedPayload).catch(err => {
      console.error('[EventBus] Audit log error:', err);
    });
  }

  async auditLogEvent(eventName, payload) {
    // If AuditLog model exists, we can save a copy of the event details
    try {
      const AuditLog = require('../models/AuditLog');
      const log = new AuditLog({
        action: `EVENT_${eventName.toUpperCase()}`,
        details: `Event ${eventName} triggered with ID ${payload.eventId}. Details: ${JSON.stringify(payload)}`,
        ipAddress: '127.0.0.1'
      });
      await log.save();
    } catch (err) {
      // Bypassed if AuditLog model requires req details
    }
  }
}

// Single instance across application
const eventBus = new EventBusService();

// Register default global event listeners for audit logs/reminders tracking
eventBus.on('booking.created', (data) => {
  console.log(`[EventBus Handler] Booking Created: ID ${data.bookingId || data.booking?._id}`);
});

eventBus.on('payment.success', (data) => {
  console.log(`[EventBus Handler] Payment Successful: Booking ${data.bookingId}, Amount $${data.amount}`);
});

module.exports = eventBus;
