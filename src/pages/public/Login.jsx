import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEnvelope } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';
import FormHeader from '../../components/FormHeader';
import InputField from '../../components/InputField';
import PasswordInput from '../../components/PasswordInput';
import SocialLoginButton from '../../components/SocialLoginButton';
import Divider from '../../components/Divider';
import Button from '../../components/Button';
import ValidationMessage from '../../components/ValidationMessage';
import ToastNotification from '../../components/ToastNotification';

/**
 * Interactive Login Page
 */
const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Validation states
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  
  // Toast state
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const validate = () => {
    const tempErrors = {};
    
    // Email Check
    if (!email) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Invalid email address format';
    }
    
    // Password Check
    if (!password) {
      tempErrors.password = 'Password is required';
    } else if (password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters long';
    }
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    
    if (!validate()) return;
    
    setIsLoading(true);
    
    // Simulate API Response delay
    setTimeout(() => {
      setIsLoading(false);
      
      // Determine redirection role based on email context for developer ease
      const normalizedEmail = email.toLowerCase();
      let role = 'customer';
      
      if (normalizedEmail.includes('admin')) {
        role = 'admin';
      } else if (normalizedEmail.includes('mechanic')) {
        role = 'mechanic';
      }
      
      // Save session details to global Auth State context
      login({
        email,
        name: role === 'admin' ? 'SysAdmin' : role === 'mechanic' ? 'Mike Kowalski' : 'John Doe',
        role
      });
      
      setToastMsg(`Logged in successfully as ${role}! Redirecting...`);
      setShowToast(true);
      
      // Redirect after toast display
      setTimeout(() => {
        navigate(`/${role}/dashboard`);
      }, 1200);
      
    }, 1500);
  };

  return (
    <div className="w-full bg-white p-8 rounded-3xl border border-secondary-200/50 shadow-xl relative">
      
      {/* Toast Warning overlay */}
      <ToastNotification
        show={showToast}
        message={toastMsg}
        type="success"
        onClose={() => setShowToast(false)}
      />

      <FormHeader
        title="Sign In"
        subtitle="Welcome back! Please enter your details to access your FixMyRide account."
      />

      {formError && <ValidationMessage message={formError} type="error" className="mb-4" />}

      <form onSubmit={handleLoginSubmit} className="space-y-4">
        {/* Email Address */}
        <InputField
          label="Email Address"
          id="email"
          type="email"
          placeholder="e.g. john@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
          }}
          error={errors.email}
          icon={FaEnvelope}
          required
        />

        {/* Password */}
        <PasswordInput
          label="Password"
          id="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
          }}
          error={errors.password}
          required
        />

        {/* Action checks options */}
        <div className="flex items-center justify-between text-xs py-1">
          <label className="flex items-center gap-2 text-secondary-600 font-semibold cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500 cursor-pointer h-4 w-4"
            />
            <span>Remember Me</span>
          </label>
          
          <Link
            to="/forgot-password"
            className="text-primary-600 hover:text-primary-700 font-bold hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        {/* Login Action Trigger */}
        <Button
          type="submit"
          variant="primary"
          className="w-full py-3"
          isLoading={isLoading}
        >
          Sign In
        </Button>
      </form>

      <Divider text="or sign in with" />

      {/* Social options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <SocialLoginButton
          provider="google"
          onClick={() => {
            setToastMsg('Google Login selected (UI Only)');
            setShowToast(true);
          }}
        />
        <SocialLoginButton
          provider="github"
          onClick={() => {
            setToastMsg('GitHub Login selected (UI Only)');
            setShowToast(true);
          }}
        />
      </div>

      <div className="text-center mt-6">
        <p className="text-xs text-secondary-500">
          Don't have an account?{' '}
          <Link to="/signup" className="text-primary-600 hover:text-primary-700 font-bold hover:underline">
            Sign Up
          </Link>
        </p>
      </div>

      {/* Helper credentials hint card for evaluation */}
      <div className="mt-6 p-3 bg-secondary-50 border border-secondary-200/50 rounded-2xl text-[10px] text-secondary-400 leading-normal text-left">
        <p className="font-bold text-secondary-500 mb-1">Developer Evaluation Tips:</p>
        <p>• Type any email containing <span className="font-semibold text-secondary-600">"admin"</span> to access the Admin Panel.</p>
        <p>• Type any email containing <span className="font-semibold text-secondary-600">"mechanic"</span> to access the Mechanic Workspace.</p>
        <p>• Type any other email to access the Customer Portal.</p>
      </div>

    </div>
  );
};

export default Login;
