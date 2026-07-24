import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaArrowLeft } from 'react-icons/fa';
import FormHeader from '../../components/FormHeader';
import InputField from '../../components/InputField';
import Button from '../../components/Button';
import ValidationMessage from '../../components/ValidationMessage';

/**
 * Forgot Password Page
 */
const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleResetSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validations
    if (!email) {
      setError('Email address is required');
      return;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Invalid email address format');
      return;
    }

    setIsLoading(true);

    // Simulate API reset call delay
    setTimeout(() => {
      setIsLoading(false);
      setIsSent(true);
    }, 1500);
  };

  return (
    <div className="w-full bg-white p-8 rounded-3xl border border-secondary-200/50 shadow-xl">
      
      {!isSent ? (
        <>
          <FormHeader
            title="Forgot Password?"
            subtitle="No worries! Enter your email address and we'll dispatch a link to reset your password."
          />

          {error && <ValidationMessage message={error} type="error" className="mb-4" />}

          <form onSubmit={handleResetSubmit} className="space-y-5">
            <InputField
              label="Email Address"
              id="email"
              type="email"
              placeholder="e.g. driver@gmail.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              icon={FaEnvelope}
              required
            />

            <Button
              type="submit"
              variant="primary"
              className="w-full py-3"
              isLoading={isLoading}
            >
              Send Reset Link
            </Button>
          </form>
        </>
      ) : (
        <div className="text-center py-4 space-y-4">
          <div className="h-14 w-14 bg-primary-50 text-primary-600 rounded-full flex items-center justify-center mx-auto shadow-md shadow-primary-500/5">
            <FaEnvelope size={20} />
          </div>

          <h2 className="font-display font-black text-secondary-900 text-2xl tracking-tight leading-none mt-2">
            Check Your Email
          </h2>
          
          <p className="text-xs sm:text-sm text-secondary-500 max-w-xs mx-auto leading-relaxed">
            We have sent a password recovery link to <span className="font-semibold text-secondary-700">{email}</span>. Click the link to define a new password.
          </p>

          <div className="pt-4 flex flex-col gap-3">
            <Link
              to="/reset-password"
              className="inline-flex items-center justify-center font-display font-semibold text-sm bg-primary-500 hover:bg-primary-600 text-white rounded-xl py-2.5 transition-all shadow-md shadow-primary-500/10 cursor-pointer"
            >
              Go to Reset Password (Mock)
            </Link>
            
            <button
              onClick={() => setIsSent(false)}
              className="text-xs font-bold text-secondary-400 hover:text-secondary-650 cursor-pointer transition-colors"
            >
              Didn't receive email? Try again
            </button>
          </div>
        </div>
      )}

      <div className="text-center mt-6 pt-2 border-t border-secondary-100">
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-xs font-semibold text-secondary-500 hover:text-secondary-800 transition-colors"
        >
          <FaArrowLeft size={10} />
          <span>Back to Sign In</span>
        </Link>
      </div>

    </div>
  );
};

export default ForgotPassword;
