const twilio = require('twilio');

const accountSid = process.env.TWILIO_ACCOUNT_SID || 'AC_placeholder';
const authToken = process.env.TWILIO_AUTH_TOKEN || 'token_placeholder';
const fromNumber = process.env.TWILIO_PHONE_NUMBER || '+15555551212';

let twilioClient = null;

if (accountSid !== 'AC_placeholder' && authToken !== 'token_placeholder') {
  twilioClient = twilio(accountSid, authToken);
}

/**
 * Twilio SMS Engine Service
 */
class SmsService {
  /**
   * Send SMS Wrapper
   */
  static async sendSms({ to, body }) {
    try {
      if (!twilioClient) {
        console.log(`[SMS Simulation] To: ${to} | Body: ${body}`);
        return { success: true, simulated: true };
      }

      const message = await twilioClient.messages.create({
        body,
        from: fromNumber,
        to
      });
      console.log(`SMS dispatched to ${to}. Message SID: ${message.sid}`);
      return message;
    } catch (error) {
      console.error(`SMS transmission to ${to} failed:`, error);
      return { success: false, error: error.message };
    }
  }

  static async sendOtp(phone, otp) {
    return this.sendSms({
      to: phone,
      body: `Your FixMyRide verification OTP is: ${otp}. Valid for 5 minutes.`
    });
  }

  static async sendEmergencyBookingAlert(phone, bookingId, vehicle) {
    return this.sendSms({
      to: phone,
      body: `FixMyRide Emergency SOS: Request #${bookingId} filed for ${vehicle}. Responders are dispatching.`
    });
  }

  static async sendMechanicAssigned(phone, mechanicName, eta) {
    return this.sendSms({
      to: phone,
      body: `FixMyRide Update: Responder ${mechanicName} is heading your way. ETA: ${eta}.`
    });
  }

  static async sendMechanicArrivalAlert(phone, mechanicName) {
    return this.sendSms({
      to: phone,
      body: `FixMyRide Notification: Responder ${mechanicName} has arrived at your breakdown site.`
    });
  }

  static async sendPaymentSuccess(phone, invoiceId, amount) {
    return this.sendSms({
      to: phone,
      body: `FixMyRide: Receipt payment of $${amount} for Invoice ${invoiceId} settled successfully. Safe travels!`
    });
  }
}

module.exports = SmsService;
