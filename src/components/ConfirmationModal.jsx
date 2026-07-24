import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';

/**
 * Reusable Confirmation Modal with animated backdrop blur
 */
const ConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'primary', // 'primary', 'danger'
  isLoading = false
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-secondary-900/60 backdrop-blur-xs"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative bg-white rounded-2xl border border-secondary-200 shadow-xl max-w-md w-full overflow-hidden z-10 p-6 space-y-4"
          >
            {/* Header */}
            <div>
              <h3 className="font-display font-black text-secondary-800 text-lg leading-tight">
                {title}
              </h3>
              <p className="text-secondary-500 text-sm mt-1.5 leading-relaxed">
                {message}
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-3 justify-end pt-2">
              <Button
                variant="outline"
                onClick={onClose}
                disabled={isLoading}
                className="grow sm:grow-0"
              >
                {cancelText}
              </Button>
              <Button
                variant={variant}
                onClick={onConfirm}
                isLoading={isLoading}
                className="grow sm:grow-0"
              >
                {confirmText}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ConfirmationModal;
