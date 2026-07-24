import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormHeader from '../../components/FormHeader';
import PasswordInput from '../../components/PasswordInput';
import PasswordStrengthMeter from '../../components/PasswordStrengthMeter';
import Button from '../../components/Button';
import ValidationMessage from '../../components/ValidationMessage';
import SuccessCard from '../../components/SuccessCard';

/**
 * Reset Password Page
 */
const ResetPassword = () => {
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Validation
  const [errors, setErrors] = useState({});

  const validate = () => {
    const tempErrors = {};

    if (!password) {
      tempErrors.password = 'Password is required';
    } else if (password.length < 8) {
      tempErrors.password = 'Password must be at least 8 characters long';
    }

    if (!confirmPassword) {
      tempErrors.confirmPassword = 'Confirmation password is required';
    } else if (password !== confirmPassword) {
      tempErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleResetSubmit = (e) => {
    e.preventDefault();
    
    if (!validate()) return;

    setIsLoading(true);

    // Simulate API delay
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <SuccessCard
        title="Password Reset Complete"
        description="Your password has been successfully updated. You can now sign in using your new credentials."
        buttonText="Go to Sign In"
        onButtonClick={() => navigate('/login')}
      />
    );
  }

  return (
    <div className="w-full bg-white p-8 rounded-3xl border border-secondary-200/50 shadow-xl">
      <FormHeader
        title="Reset Password"
        subtitle="Create a new secure password. Make sure it contains capital letters, numbers, and symbols."
      />

      <form onSubmit={handleResetSubmit} className="space-y-4">
        {/* New Password */}
        <div className="flex flex-col gap-1">
          <PasswordInput
            label="New Password"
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
          <PasswordStrengthMeter password={password} />
        </div>

        {/* Confirm Password */}
        <PasswordInput
          label="Confirm Password"
          id="confirmPassword"
          placeholder="Re-enter new password"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: '' }));
          }}
          error={errors.confirmPassword}
          required
        />

        {/* Submit */}
        <Button
          type="submit"
          variant="primary"
          className="w-full py-3"
          isLoading={isLoading}
        >
          Update Password
        </Button>
      </form>
    </div>
  );
};

export default ResetPassword;
