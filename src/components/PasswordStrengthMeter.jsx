import React from 'react';

/**
 * Reusable Password Strength Indicator
 */
const PasswordStrengthMeter = ({ password = '' }) => {
  // Strength criteria calculations
  const getStrengthScore = (pass) => {
    if (!pass) return 0;
    let score = 0;
    
    // Criteria checks
    if (pass.length >= 8) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;
    
    return score;
  };

  const score = getStrengthScore(password);

  const getMeterConfig = (lvl) => {
    switch (lvl) {
      case 1:
        return { label: 'Weak', color: 'bg-rose-500', width: 'w-1/4' };
      case 2:
        return { label: 'Fair', color: 'bg-orange-500', width: 'w-2/4' };
      case 3:
        return { label: 'Good', color: 'bg-yellow-500', width: 'w-3/4' };
      case 4:
        return { label: 'Strong', color: 'bg-emerald-500', width: 'w-full' };
      default:
        return { label: '', color: 'bg-secondary-200', width: 'w-0' };
    }
  };

  const config = getMeterConfig(score);

  if (!password) return null;

  return (
    <div className="w-full flex flex-col gap-1 mt-1.5">
      {/* Visual meter bar track */}
      <div className="h-1.5 w-full bg-secondary-100 rounded-full overflow-hidden">
        <div className={`h-full transition-all duration-300 ${config.color} ${config.width}`} />
      </div>
      
      {/* Level label */}
      <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-secondary-400">
        <span>Password Security</span>
        <span className={score === 4 ? 'text-emerald-600' : score === 3 ? 'text-yellow-600' : score === 2 ? 'text-orange-600' : 'text-rose-600'}>
          {config.label}
        </span>
      </div>
    </div>
  );
};

export default PasswordStrengthMeter;
