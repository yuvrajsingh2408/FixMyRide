const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.ethereal.email',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER || 'ethereal_user_placeholder',
    pass: process.env.SMTP_PASS || 'ethereal_pass_placeholder'
  }
});

/**
 * Reusable Email Notification Service
 */
class EmailService {
  /**
   * Send mail wrapper
   */
  static async sendMail({ to, subject, html, attachments = [] }) {
    try {
      const info = await transporter.sendMail({
        from: `"FixMyRide System Operations" <${process.env.SMTP_FROM || 'ops@fixmyride.com'}>`,
        to,
        subject,
        html,
        attachments
      });
      console.log(`Email message sent to ${to}. Message ID: ${info.messageId}`);
      return info;
    } catch (error) {
      console.error(`Email dispatch to ${to} failed:`, error);
      // Suppress Ethereal socket connection failures locally to bypass crashes
      return { success: false, error: error.message };
    }
  }

  /**
   * HTML Template layouts builder
   */
  static getBaseTemplate(title, bodyContent) {
    return `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
        <div style="text-align: center; border-bottom: 2px solid #f97316; padding-bottom: 15px;">
          <h2 style="color: #1e293b; margin: 0;">FixMyRide</h2>
          <span style="font-size: 11px; color: #64748b; text-transform: uppercase; letter-spacing: 1px;">SaaS Field Operations Console</span>
        </div>
        <div style="padding: 20px 0; color: #334155; line-height: 1.6; font-size: 13px;">
          <h3 style="color: #0f172a; font-size: 16px; margin-top: 0;">${title}</h3>
          ${bodyContent}
        </div>
        <div style="text-align: center; border-top: 1px solid #e2e8f0; padding-top: 15px; font-size: 11px; color: #94a3b8;">
          <p>© 2026 FixMyRide Emergency Service Network. All Rights Reserved.</p>
          <p>If you did not request this communication, please contact system support.</p>
        </div>
      </div>
    `;
  }

  static async send2FaOtp(email, otp) {
    const html = this.getBaseTemplate(
      'Your Two-Factor Authentication Code',
      `<p>You requested a verification code to access your FixMyRide account. Your OTP code is:</p>
       <h1 style="color: #f97316; font-size: 32px; letter-spacing: 4px; text-align: center; margin: 20px 0;">${otp}</h1>
       <p>This code is valid for 5 minutes. If you did not request this code, please secure your account immediately.</p>`
    );
    return this.sendMail({ to: email, subject: 'FixMyRide 2FA Authentication Code', html });
  }

  static async sendSignupVerification(email, token) {
    const link = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/verify-email?token=${token}`;
    const html = this.getBaseTemplate(
      'Verify Your Registration Account',
      `<p>Welcome to the FixMyRide network! Please verify your email account to unlock breakdown requests filing panels.</p>
       <a href="${link}" style="display: inline-block; padding: 10px 20px; background-color: #f97316; color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: bold; margin-top: 15px;">Verify Email Address</a>`
    );
    return this.sendMail({ to: email, subject: 'Verify Your FixMyRide Email', html });
  }

  static async sendVerificationEmail(email, token) {
    return this.sendSignupVerification(email, token);
  }

  static async sendPasswordReset(email, token) {
    const link = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/reset-password?token=${token}`;
    const html = this.getBaseTemplate(
      'Reset Account Password Request',
      `<p>We received a password reset query. Click below to specify new credential details. Expires in 1 hour.</p>
       <a href="${link}" style="display: inline-block; padding: 10px 20px; background-color: #1e293b; color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: bold; margin-top: 15px;">Reset Password</a>`
    );
    return this.sendMail({ to: email, subject: 'Reset FixMyRide Account Password', html });
  }

  static async sendBookingConfirmation(email, booking) {
    const html = this.getBaseTemplate(
      'Emergency Booking Confirmed',
      `<p>Your roadside assistance dispatch ticket has been confirmed. Dispatch details:</p>
       <ul>
         <li><strong>Type:</strong> ${booking.breakdownType || 'Emergency callout'}</li>
         <li><strong>Estimated charge:</strong> $${booking.totalAmount || 120}</li>
         <li><strong>SLA ETA:</strong> 15 mins</li>
       </ul>`
    );
    return this.sendMail({ to: email, subject: 'FixMyRide: Booking Confirmed', html });
  }

  static async sendMechanicAssigned(email, mechanicName, eta) {
    const html = this.getBaseTemplate(
      'Rescue Specialist Dispatched',
      `<p>Verified responder <strong>${mechanicName}</strong> is heading over to your breakdown site. ETA: <strong>${eta}</strong>.</p>`
    );
    return this.sendMail({ to: email, subject: 'FixMyRide: Mechanic Assigned', html });
  }

  static async sendMechanicArrived(email, mechanicName) {
    const html = this.getBaseTemplate(
      'Mechanic Arrived at Site',
      `<p>Your responder <strong>${mechanicName}</strong> is now on site and beginning diagnostic checks.</p>`
    );
    return this.sendMail({ to: email, subject: 'FixMyRide: Responder On Site', html });
  }

  static async sendPaymentSuccess(email, invoiceNumber, amount) {
    const html = this.getBaseTemplate(
      'Receipt: Payment Settled',
      `<p>Thank you! Your payment of <strong>$${amount}</strong> for Invoice <strong>${invoiceNumber}</strong> was completed successfully.</p>`
    );
    return this.sendMail({ to: email, subject: 'FixMyRide: Payment Successful', html });
  }

  static async sendPaymentFailed(email, bookingId) {
    const html = this.getBaseTemplate(
      'Payment Transaction Failed',
      `<p>Your transaction for booking <strong>#${bookingId}</strong> failed. Please log in to retry payment.</p>`
    );
    return this.sendMail({ to: email, subject: 'FixMyRide: Billing Alert', html });
  }

  static async sendInvoiceEmail(email, pdfBuffer, invoiceNumber) {
    const html = this.getBaseTemplate(
      'Roadside Rescue Invoice Issued',
      `<p>Please find attached the electronically generated invoice copy <strong>${invoiceNumber}</strong> matching your service callout.</p>`
    );
    return this.sendMail({
      to: email,
      subject: `Invoice ${invoiceNumber}`,
      html,
      attachments: [{ filename: `${invoiceNumber}.pdf`, content: pdfBuffer }]
    });
  }

  static async sendComplaintUpdate(email, complaintId, status) {
    const html = this.getBaseTemplate(
      'Complaint Ticket Updated',
      `<p>Your support ticket <strong>#${complaintId}</strong> status changed to: <strong>${status}</strong>.</p>`
    );
    return this.sendMail({ to: email, subject: 'FixMyRide: Support Update', html });
  }

  static async sendMechanicVerificationAlert(email, status) {
    const html = this.getBaseTemplate(
      'Profile verification status check',
      `<p>Administrative audits updated your verification status check to: <strong>${status}</strong>.</p>`
    );
    return this.sendMail({ to: email, subject: 'FixMyRide: Verification Log Update', html });
  }

  static async sendAdminAlert(subject, message) {
    const html = this.getBaseTemplate(
      'System Administrative Warning Alert',
      `<p>System log metrics threshold crossed: <strong>${message}</strong></p>`
    );
    return this.sendMail({ to: process.env.ADMIN_EMAIL || 'ops@fixmyride.com', subject, html });
  }
}

module.exports = EmailService;
