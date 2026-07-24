const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true },
  invoice: { type: mongoose.Schema.Types.ObjectId, ref: 'Invoice' },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  paymentId: { type: String }, // Stripe Charge/Intent ID or Razorpay Payment ID
  razorpayOrderId: { type: String },
  signature: { type: String },
  status: { type: String, enum: ['Pending', 'Completed', 'Failed', 'Refunded'], default: 'Pending' },
  method: { type: String }, // 'Razorpay' or 'Stripe'
  currency: { type: String, default: 'INR' },
  amount: { type: Number, required: true },
  transactionTime: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Payment', paymentSchema);
