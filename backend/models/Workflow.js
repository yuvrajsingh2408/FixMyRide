const mongoose = require('mongoose');

const workflowSchema = new mongoose.Schema({
  name: { type: String, required: true },
  trigger: { 
    type: String, 
    required: true, 
    enum: ['booking_created', 'payment_success', 'mechanic_assigned', 'booking_completed', 'low_battery', 'high_temperature'] 
  },
  steps: [{
    action: { type: String, required: true, enum: ['send_sms', 'send_email', 'send_push', 'send_whatsapp', 'generate_invoice', 'assign_mechanic'] },
    params: { type: mongoose.Schema.Types.Mixed, default: {} },
    delaySeconds: { type: Number, default: 0 }
  }],
  status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' }
}, { timestamps: true });

module.exports = mongoose.model('Workflow', workflowSchema);
