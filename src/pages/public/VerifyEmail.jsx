import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaEnvelopeOpenText, FaPaperPlane } from 'react-icons/fa';
import Card from '../../components/Card';
import Button from '../../components/Button';
import ToastNotification from '../../components/ToastNotification';

/**
 * Email Verification Screen
 */
const VerifyEmail = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('your.email@example.com');
  const [resending, setResending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  
  // Toast state
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    // Read temporarily saved register context to display real user email
    const stored = localStorage.getItem('temp_signup_user');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.email) setEmail(parsed.email);
      } catch (e) {
        // Fallback
      }
    }
  }, []);

  const handleResend = () => {
    setResending(true);
    setTimeout(() => {
      setResending(false);
      setToastMsg('Verification email resent successfully!');
      setShowToast(true);
    }, 1200);
  };

  const handleSimulateVerification = () => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      navigate('/account-created');
    }, 1500);
  };

  return (
    <div className="w-full max-w-md">
      {/* Toast Alert overlay */}
      <ToastNotification
        show={showToast}
        message={toastMsg}
        type="success"
        onClose={() => setShowToast(false)}
      />

      <Card className="text-center p-4">
        <div className="flex flex-col items-center gap-5 py-4">
          
          {/* Animated Illustration Header */}
          <div className="h-16 w-16 bg-blue-50 text-primary-500 rounded-2xl flex items-center justify-center shadow-md shadow-primary-500/5 animate-bounce">
            <FaEnvelopeOpenText size={28} />
          </div>

          {/* Verification headers */}
          <div className="space-y-2">
            <h2 className="font-display font-black text-secondary-900 text-2xl tracking-tight leading-tight">
              Verify Your Email
            </h2>
            <p className="text-xs sm:text-sm text-secondary-500 max-w-xs mx-auto leading-relaxed">
              We have dispatched a verification link to <span className="font-semibold text-secondary-700">{email}</span>. Click the link in the mail to activate your profile.
            </p>
          </div>

          {/* Action Check Buttons */}
          <div className="w-full space-y-3 pt-4">
            <Button
              onClick={handleSimulateVerification}
              variant="primary"
              className="w-full py-3 shadow-lg shadow-primary-500/10"
              isLoading={verifying}
            >
              Verify Email (Simulate)
            </Button>

            <Button
              onClick={handleResend}
              variant="outline"
              className="w-full py-3 bg-transparent border-secondary-200 text-secondary-600 hover:bg-secondary-50"
              isLoading={resending}
              icon={FaPaperPlane}
            >
              Resend Verification Link
            </Button>
          </div>

        </div>
      </Card>
    </div>
  );
};

export default VerifyEmail;
