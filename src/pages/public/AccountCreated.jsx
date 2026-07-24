import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import SuccessCard from '../../components/SuccessCard';

/**
 * Account Created Success Page
 */
const AccountCreated = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [role, setRole] = useState('customer');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  useEffect(() => {
    // Read the temporarily cached signup user session context
    const stored = localStorage.getItem('temp_signup_user');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.role) setRole(parsed.role);
        if (parsed.email) setEmail(parsed.email);
        if (parsed.name) setName(parsed.name);
      } catch (e) {
        // Fallback
      }
    }
  }, []);

  const handleGoToDashboard = () => {
    // Perform authentication login session registry matching signup
    login({
      email: email || `${role}@gmail.com`,
      name: name || (role === 'mechanic' ? 'Mike Kowalski' : 'John Doe'),
      role
    });

    // Wipe cached signups context
    localStorage.removeItem('temp_signup_user');

    // Route directly to user workspace
    navigate(`/${role}/dashboard`);
  };

  return (
    <SuccessCard
      title="Account Confirmed!"
      description={`Congratulations! Your profile has been successfully created and verified. Click below to enter your workspace.`}
      buttonText="Go to Dashboard"
      onButtonClick={handleGoToDashboard}
    />
  );
};

export default AccountCreated;
