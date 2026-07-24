const { createWorker, getQueue } = require('../config/bullmq');

// Initialize Queues
const invoiceQueue = getQueue('invoice');
const emailQueue = getQueue('email');
const smsQueue = getQueue('sms');
const pushQueue = getQueue('push');
const aiProcessingQueue = getQueue('aiProcessing');
const reportQueue = getQueue('report');
const cleanupQueue = getQueue('cleanup');

/**
 * 1. Invoice Worker
 */
createWorker('invoice', async (job) => {
  const { bookingId } = job.data;
  console.log(`[Worker] Generating invoice for booking: ${bookingId}`);
  
  const Invoice = require('../models/Invoice');
  const Booking = require('../models/Booking');

  const booking = await Booking.findById(bookingId);
  if (!booking) return;

  const invoiceNumber = `INV-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
  const invoice = new Invoice({
    booking: bookingId,
    customer: booking.customer,
    mechanic: booking.mechanic,
    invoiceNumber,
    baseAmount: booking.totalAmount * 0.9,
    taxAmount: booking.totalAmount * 0.1,
    totalAmount: booking.totalAmount,
    paymentStatus: booking.paymentStatus || 'Pending'
  });
  await invoice.save();

  booking.invoice = invoice._id;
  await booking.save();
  
  // Queue notification & email
  await emailQueue.add('sendInvoiceEmail', { email: 'billing@fmr.com', invoiceId: invoice._id });
});

/**
 * 2. Email Worker
 */
createWorker('email', async (job) => {
  const { to, subject, html, email, token } = job.data;
  console.log(`[Worker] Sending email to: ${to || email}`);
  
  const emailService = require('../services/emailService');
  if (job.name === 'sendVerificationEmail') {
    await emailService.sendVerificationEmail(email, token);
  } else {
    await emailService.sendMail({ to: to || email, subject: subject || 'FixMyRide Invoice Alert', html: html || '<h4>Paid</h4>' });
  }
});

/**
 * 3. SMS Worker
 */
createWorker('sms', async (job) => {
  const { phone, text, type } = job.data;
  console.log(`[Worker] Dispatching SMS to: ${phone}`);
  
  const smsService = require('../services/smsService');
  await smsService.sendSms(phone, text || 'FixMyRide System Update alert.');
});

/**
 * 4. Push Notification Worker
 */
createWorker('push', async (job) => {
  const { recipient, title, message } = job.data;
  console.log(`[Worker] Triggering web push notification to recipient: ${recipient}`);
  
  const Notification = require('../models/Notification');
  const n = new Notification({
    recipient,
    title,
    message,
    isRead: false
  });
  await n.save();
});

/**
 * 5. AI Image Processor Worker
 */
createWorker('aiProcessing', async (job) => {
  const { analysisId } = job.data;
  console.log(`[Worker] Processing neural diagnostic check on analysis log: ${analysisId}`);
  
  const AiAnalysis = require('../models/AiAnalysis');
  const log = await AiAnalysis.findById(analysisId);
  if (!log) return;

  // Simulate long running object detection computation
  log.inspectionSummary = `AI Neural processing checks verify details: ${log.inspectionSummary}. Object detection verified tire and rims alignment parameters.`;
  await log.save();
});

/**
 * 6. Advanced Report Exporter Worker
 */
createWorker('report', async (job) => {
  const { reportId, type } = job.data;
  console.log(`[Worker] Compiling system report type: ${type}`);
});

/**
 * 7. Daily Cleanup Worker
 */
createWorker('cleanup', async (job) => {
  console.log('[Worker] Running database session checks and expired codes sweep...');
  
  const User = require('../models/User');
  
  // Unlock accounts whose lockout period has passed
  await User.updateMany(
    { lockUntil: { $lt: new Date() } },
    { $unset: { lockUntil: 1 }, $set: { loginAttempts: 0 } }
  );
});

module.exports = {
  invoiceQueue,
  emailQueue,
  smsQueue,
  pushQueue,
  aiProcessingQueue,
  reportQueue,
  cleanupQueue
};
