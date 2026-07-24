import React from 'react';
import { motion } from 'framer-motion';
import { FaCheck } from 'react-icons/fa';
import Card from './Card';
import Button from './Button';

/**
 * Reusable Auth Success screen container
 */
const SuccessCard = ({
  title,
  description,
  buttonText = 'Continue',
  onButtonClick,
  className = ''
}) => {
  return (
    <Card className={`max-w-md w-full text-center ${className}`}>
      <div className="flex flex-col items-center gap-5 py-3">
        {/* Animated Checkmark Circle */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="h-16 w-16 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/20"
        >
          <FaCheck size={26} />
        </motion.div>

        {/* Text descriptions */}
        <div className="space-y-2">
          <h2 className="font-display font-black text-secondary-900 text-2xl tracking-tight leading-tight">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-secondary-500 max-w-xs mx-auto leading-relaxed">
            {description}
          </p>
        </div>

        {/* Action Trigger */}
        <div className="w-full pt-4">
          <Button onClick={onButtonClick} variant="primary" className="w-full">
            {buttonText}
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default SuccessCard;
