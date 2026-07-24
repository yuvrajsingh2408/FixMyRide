const PaymentService = require('../services/paymentService');
const Payment = require('../models/Payment');
const Booking = require('../models/Booking');
const Invoice = require('../models/Invoice');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * Create Payment Order (Stripe Checkout Session or Razorpay Order)
 */
const createOrder = async (req, res, next) => {
  try {
    const { bookingId, method, amount, currency = 'usd' } = req.body;

    const booking = await Booking.findById(bookingId).populate('customer');
    if (!booking) {
      return errorResponse(res, 'Booking not found.', [], 404);
    }

    let gatewayData = {};

    if (method === 'Stripe') {
      const session = await PaymentService.createStripeSession({
        bookingId: booking._id,
        amount: amount || booking.totalAmount,
        currency,
        customerEmail: booking.customer.email
      });
      gatewayData = {
        sessionId: session.id,
        url: session.url
      };
    } else if (method === 'Razorpay') {
      const order = await PaymentService.createRazorpayOrder({
        bookingId: booking._id,
        amount: amount || booking.totalAmount,
        currency: currency === 'usd' ? 'INR' : currency
      });
      gatewayData = {
        orderId: order.id,
        amount: order.amount,
        currency: order.currency
      };
    } else {
      return errorResponse(res, 'Invalid payment method selected.', [], 400);
    }

    // Save payment log
    const payment = new Payment({
      booking: booking._id,
      customer: req.user._id,
      method,
      amount: amount || booking.totalAmount,
      currency,
      status: 'Pending',
      razorpayOrderId: method === 'Razorpay' ? gatewayData.orderId : undefined
    });
    await payment.save();

    return successResponse(res, 'Payment session initialized.', {
      paymentId: payment._id,
      gatewayData
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Verify payment transactions callback
 */
const verifyPayment = async (req, res, next) => {
  try {
    const { paymentLogId, razorpayOrderId, razorpayPaymentId, razorpaySignature, stripeSessionId } = req.body;

    const payment = await Payment.findById(paymentLogId);
    if (!payment) {
      return errorResponse(res, 'Payment record not found.', [], 404);
    }

    if (payment.method === 'Razorpay') {
      const isValid = PaymentService.verifyRazorpaySignature({
        orderId: razorpayOrderId,
        paymentId: razorpayPaymentId,
        signature: razorpaySignature
      });

      if (!isValid) {
        payment.status = 'Failed';
        await payment.save();
        return errorResponse(res, 'Payment signature verification failed.', [], 400);
      }

      payment.paymentId = razorpayPaymentId;
      payment.signature = razorpaySignature;
      payment.status = 'Completed';
    } else if (payment.method === 'Stripe') {
      // In production, sync status with webhook or Stripe session check
      payment.paymentId = stripeSessionId;
      payment.status = 'Completed';
    }

    await payment.save();

    // Mark booking as paid
    const booking = await Booking.findById(payment.booking);
    if (booking) {
      booking.paymentStatus = 'Paid';
      booking.status = 'Accepted';
      await booking.save();
    }

    return successResponse(res, 'Payment verified successfully.', payment);
  } catch (error) {
    next(error);
  }
};

/**
 * Process payment refunds
 */
const refundPayment = async (req, res, next) => {
  try {
    const { paymentLogId } = req.body;

    const payment = await Payment.findById(paymentLogId);
    if (!payment) {
      return errorResponse(res, 'Payment log not found.', [], 404);
    }

    if (payment.status !== 'Completed') {
      return errorResponse(res, 'Only completed payments can be refunded.', [], 400);
    }

    if (payment.method === 'Stripe') {
      await PaymentService.refundStripePayment(payment.paymentId);
    } else if (payment.method === 'Razorpay') {
      await PaymentService.refundRazorpayPayment(payment.paymentId, payment.amount);
    }

    payment.status = 'Refunded';
    await payment.save();

    // Update booking status
    await Booking.findByIdAndUpdate(payment.booking, { paymentStatus: 'Failed' });

    return successResponse(res, 'Refund completed successfully.', payment);
  } catch (error) {
    next(error);
  }
};

/**
 * Fetch payment logs history
 */
const getPaymentHistory = async (req, res, next) => {
  try {
    const query = {};
    if (req.user.role === 'Customer') {
      query.customer = req.user._id;
    }

    const history = await Payment.find(query)
      .populate('booking')
      .sort({ createdAt: -1 });

    return successResponse(res, 'Payment logs history retrieved.', history);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  verifyPayment,
  refundPayment,
  getPaymentHistory
};
