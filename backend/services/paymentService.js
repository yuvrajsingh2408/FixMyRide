const Stripe = require('stripe');
const Razorpay = require('razorpay');
const crypto = require('crypto');

const stripeKey = process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder';
const stripe = new Stripe(stripeKey);

const razorpayKeyId = process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholder';
const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET || 'rzp_secret_placeholder';
const razorpay = new Razorpay({
  key_id: razorpayKeyId,
  key_secret: razorpayKeySecret
});

/**
 * Payment Service integration wrapper
 */
class PaymentService {
  /**
   * Create Stripe Checkout Session
   */
  static async createStripeSession({ bookingId, amount, currency = 'usd', customerEmail }) {
    try {
      if (stripeKey === 'sk_test_placeholder') {
        return {
          id: `sess_mock_${Date.now()}`,
          url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/customer/dashboard`
        };
      }
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [{
          price_data: {
            currency: currency,
            product_data: { name: `Roadside Assistance Service Booking #${bookingId}` },
            unit_amount: Math.round(amount * 100)
          },
          quantity: 1
        }],
        mode: 'payment',
        success_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/customer/dashboard?payment=success&bookingId=${bookingId}`,
        cancel_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/customer/dashboard?payment=failed&bookingId=${bookingId}`,
        customer_email: customerEmail
      });
      return session;
    } catch (error) {
      console.error('Stripe Checkout Session error:', error);
      throw error;
    }
  }

  /**
   * Create Razorpay Order
   */
  static async createRazorpayOrder({ bookingId, amount, currency = 'INR' }) {
    try {
      if (razorpayKeyId === 'rzp_test_placeholder') {
        return {
          id: `order_mock_${Date.now()}`,
          amount: amount * 15,
          currency: currency
        };
      }
      const options = {
        amount: Math.round(amount * 100),
        currency: currency,
        receipt: `receipt_${bookingId}`,
        payment_capture: 1
      };
      const order = await razorpay.orders.create(options);
      return order;
    } catch (error) {
      console.error('Razorpay Order error:', error);
      throw error;
    }
  }

  /**
   * Verify Razorpay payment signature
   */
  static verifyRazorpaySignature({ orderId, paymentId, signature }) {
    if (razorpayKeyId === 'rzp_test_placeholder') {
      return true;
    }
    const hash = crypto
      .createHmac('sha256', razorpayKeySecret)
      .update(`${orderId}|${paymentId}`)
      .digest('hex');
    return hash === signature;
  }

  /**
   * Refund Stripe payment
   */
  static async refundStripePayment(paymentIntentId) {
    try {
      if (stripeKey === 'sk_test_placeholder' || paymentIntentId.startsWith('sess_mock')) {
        return { status: 'succeeded', id: `ref_mock_${Date.now()}` };
      }
      const refund = await stripe.refunds.create({ payment_intent: paymentIntentId });
      return refund;
    } catch (error) {
      console.error('Stripe Refund error:', error);
      throw error;
    }
  }

  /**
   * Refund Razorpay payment
   */
  static async refundRazorpayPayment(paymentId, amount) {
    try {
      if (razorpayKeyId === 'rzp_test_placeholder' || paymentId.startsWith('order_mock')) {
        return { status: 'refunded', id: `ref_mock_${Date.now()}` };
      }
      const refund = await razorpay.payments.refund(paymentId, { amount: Math.round(amount * 100) });
      return refund;
    } catch (error) {
      console.error('Razorpay Refund error:', error);
      throw error;
    }
  }
}

module.exports = PaymentService;
