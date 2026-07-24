import React from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FaGithub } from 'react-icons/fa';

/**
 * Reusable Social Authentication Button
 */
const SocialLoginButton = ({ provider = 'google', onClick, ...props }) => {
  const isGoogle = provider.toLowerCase() === 'google';
  
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-center justify-center gap-3 px-4 py-2.5 bg-white border border-secondary-200 hover:border-secondary-300 rounded-xl text-sm font-semibold text-secondary-700 hover:text-secondary-800 hover:bg-secondary-50 active:scale-[0.98] transition-all cursor-pointer focus:outline-none focus-ring"
      {...props}
    >
      {isGoogle ? (
        <FcGoogle size={20} className="shrink-0" />
      ) : (
        <FaGithub size={20} className="text-[#24292e] shrink-0" />
      )}
      <span>Continue with {isGoogle ? 'Google' : 'GitHub'}</span>
    </button>
  );
};

export default SocialLoginButton;
