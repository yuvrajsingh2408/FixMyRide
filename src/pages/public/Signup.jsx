import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import FormHeader from '../../components/FormHeader';
import InputField from '../../components/InputField';
import PasswordInput from '../../components/PasswordInput';
import PasswordStrengthMeter from '../../components/PasswordStrengthMeter';
import Button from '../../components/Button';
import ValidationMessage from '../../components/ValidationMessage';
import ToastNotification from '../../components/ToastNotification';

/**
 * Interactive Register (Signup) Page
 */
const Signup = () => {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('customer'); // 'customer' or 'mechanic'
  const [agreed, setAgreed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Validation errors
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');

  // Toast
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const validate = () => {
    const tempErrors = {};

    if (!name.trim()) {
      tempErrors.name = 'Full name is required';
    }

    if (!email) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Invalid email address format';
    }

    if (!phone) {
      tempErrors.phone = 'Mobile number is required';
    } else if (!/^[0-9+\s-]{8,15}$/.test(phone.trim())) {
      tempErrors.phone = 'Invalid phone number format';
    }

    if (!password) {
      tempErrors.password = 'Password is required';
    } else if (password.length < 8) {
      tempErrors.password = 'Password must be at least 8 characters';
    }

    if (!confirmPassword) {
      tempErrors.confirmPassword = 'Confirmation password is required';
    } else if (password !== confirmPassword) {
      tempErrors.confirmPassword = 'Passwords do not match';
    }

    if (!agreed) {
      tempErrors.agreed = 'You must agree to the Terms & Privacy Policy';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    if (!validate()) return;

    setIsLoading(true);

    // Simulate API registration delay
    setTimeout(() => {
      setIsLoading(false);
      
      // Cache signup details temporarily in local storage for verify-email screen context
      localStorage.setItem('temp_signup_user', JSON.stringify({ name, email, role }));

      setToastMsg('Account created successfully! Dispatched verification email.');
      setShowToast(true);

      // Redirect to Email Verification page
      setTimeout(() => {
        navigate('/verify-email');
      }, 1200);

    }, 1500);
  };

  return (
    <div className="w-full bg-white p-8 rounded-3xl border border-secondary-200/50 shadow-xl relative">
      
      {/* Toast alert indicator */}
      <ToastNotification
        show={showToast}
        message={toastMsg}
        type="success"
        onClose={() => setShowToast(false)}
      />

      <FormHeader
        title="Create Account"
        subtitle="Create your profile to request assistance or apply as a mechanic."
      />

      {formError && <ValidationMessage message={formError} type="error" className="mb-4" />}

      <form onSubmit={handleRegisterSubmit} className="space-y-4">
        
        {/* Role Switcher Toggles */}
        <div className="grid grid-cols-2 gap-3 p-1 bg-secondary-100 rounded-xl mb-2">
          <button
            type="button"
            onClick={() => setRole('customer')}
            className={`py-2 px-3 text-xs font-bold rounded-lg transition-all font-display cursor-pointer ${
              role === 'customer'
                ? 'bg-white text-secondary-800 shadow-xs'
                : 'text-secondary-400 hover:text-secondary-600'
            }`}
          >
            I Need Assistance
          </button>
          <button
            type="button"
            onClick={() => setRole('mechanic')}
            className={`py-2 px-3 text-xs font-bold rounded-lg transition-all font-display cursor-pointer ${
              role === 'mechanic'
                ? 'bg-white text-secondary-800 shadow-xs'
                : 'text-secondary-400 hover:text-secondary-600'
            }`}
          >
            I Am A Mechanic
          </button>
        </div>

        {/* Full Name */}
        <InputField
          label="Full Name"
          id="name"
          placeholder="e.g. John Doe"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
          }}
          error={errors.name}
          icon={FaUser}
          required
        />

        {/* Email Address */}
        <InputField
          label="Email Address"
          id="email"
          type="email"
          placeholder="john@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
          }}
          error={errors.email}
          icon={FaEnvelope}
          required
        />

        {/* Mobile Number */}
        <InputField
          label="Mobile Number"
          id="phone"
          placeholder="+1 (555) 0199"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
          }}
          error={errors.phone}
          icon={FaPhoneAlt}
          required
        />

        {/* Password */}
        <div className="flex flex-col gap-1">
          <PasswordInput
            label="Password"
            id="password"
            placeholder="Min. 8 characters"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
            }}
            error={errors.password}
            required
          />
          {/* Password complexity strength indicator meter */}
          <PasswordStrengthMeter password={password} />
        </div>

        {/* Confirm Password */}
        <PasswordInput
          label="Confirm Password"
          id="confirmPassword"
          placeholder="Re-enter password"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: '' }));
          }}
          error={errors.confirmPassword}
          required
        />

        {/* Agreement Checkbox */}
        <div className="flex flex-col gap-1 py-1">
          <label className="flex items-start gap-2.5 text-xs text-secondary-650 cursor-pointer select-none leading-normal">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => {
                setAgreed(e.target.checked);
                if (errors.agreed) setErrors((prev) => ({ ...prev, agreed: '' }));
              }}
              className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500 cursor-pointer h-4 w-4 mt-0.5"
            />
            <span>
              I agree to the{' '}
              <a href="#" className="text-primary-600 font-semibold hover:underline">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" className="text-primary-600 font-semibold hover:underline">
                Privacy Policy
              </a>
            </span>
          </label>
          {errors.agreed && <p className="text-[10px] text-red-500 font-medium">{errors.agreed}</p>}
        </div>

        {/* Action button trigger */}
        <Button
          type="submit"
          variant="primary"
          className="w-full py-3"
          isLoading={isLoading}
        >
          Create Account
        </Button>
      </form>

      <div className="text-center mt-6">
        <p className="text-xs text-secondary-500">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-600 hover:text-primary-700 font-bold hover:underline">
            Sign In
          </Link>
        </p>
      </div>

    </div>
  );
};

export default Signup;
