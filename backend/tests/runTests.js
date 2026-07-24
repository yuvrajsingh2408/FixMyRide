const PaymentService = require('../services/paymentService');
const PdfService = require('../services/pdfService');
const EmailService = require('../services/emailService');
const SmsService = require('../services/smsService');
const assert = require('assert');

/**
 * Custom Node-native Test Runner for backend validation
 */
async function runAllTests() {
  console.log('=========================================');
  console.log('RUNNING FIXMYRIDE PRODUCTION TEST SUITE  ');
  console.log('=========================================');

  let passed = 0;
  let failed = 0;

  async function testCase(name, fn) {
    try {
      await fn();
      console.log(`[PASS] ${name}`);
      passed++;
    } catch (error) {
      console.error(`[FAIL] ${name}:`, error.message);
      failed++;
    }
  }

  // 1. Stripe Checkout integrations
  await testCase('Stripe Session Initializer check', async () => {
    const session = await PaymentService.createStripeSession({
      bookingId: 'FMR-90111',
      amount: 150.00,
      customerEmail: 'test@gmail.com'
    });
    assert.ok(session.id);
    assert.ok(session.url);
  });

  // 2. Razorpay Order payloads
  await testCase('Razorpay Order payload check', async () => {
    const order = await PaymentService.createRazorpayOrder({
      bookingId: 'FMR-90111',
      amount: 120.00
    });
    assert.ok(order.id);
    assert.ok(order.amount);
  });

  // 3. PDF Invoice compile buffer check
  await testCase('PDF Invoice compile buffer check', async () => {
    const mockInvoice = {
      invoiceNumber: 'INV-12345678',
      baseAmount: 100,
      taxAmount: 15,
      totalAmount: 115,
      items: [{ description: 'Engine diagnostics rescue', amount: 100 }],
      createdAt: new Date()
    };
    const mockBooking = { _id: 'mock_booking_id_obj' };
    const pdfBuffer = await PdfService.generateInvoicePDF(mockInvoice, mockBooking);
    assert.ok(pdfBuffer instanceof Buffer);
    assert.ok(pdfBuffer.length > 0);
  });

  // 4. Nodemailer HTML template compilations
  await testCase('Nodemailer HTML templates builder check', async () => {
    const template = EmailService.getBaseTemplate('System Title Check', '<p>Active content</p>');
    assert.ok(template.includes('System Title Check'));
    assert.ok(template.includes('Active content'));
    assert.ok(template.includes('FixMyRide'));
  });

  // 5. Twilio SMS logs simulation
  await testCase('Twilio SMS log traces check', async () => {
    const res = await SmsService.sendOtp('+15555551212', '123456');
    assert.ok(res.success);
    assert.ok(res.simulated);
  });

  console.log('\n=========================================');
  console.log(`TEST RUN COMPLETED. Passed: ${passed} | Failed: ${failed}`);
  console.log('=========================================');

  if (failed > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

if (require.main === module) {
  runAllTests().catch(err => {
    console.error('Fatal Test Suite Error:', err);
    process.exit(1);
  });
}
