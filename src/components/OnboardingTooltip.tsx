import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, HelpCircle } from 'lucide-react';

interface OnboardingTooltipProps {
  isVisible: boolean;
  title: string;
  content: string;
  position: { top?: number; left?: number; right?: number; bottom?: number };
  onNext?: () => void;
  onSkip: () => void;
  isLastStep?: boolean;
  stepNumber?: number;
  totalSteps?: number;
}

export function OnboardingTooltip({
  isVisible,
  title,
  content,
  position,
  onNext,
  onSkip,
  isLastStep = false,
  stepNumber = 1,
  totalSteps = 1
}: OnboardingTooltipProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Tooltip */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="fixed z-50 w-80 bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl"
            style={position}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-800">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <HelpCircle className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">{title}</h3>
                  <p className="text-gray-400 text-xs">
                    Step {stepNumber} of {totalSteps}
                  </p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onSkip}
                className="p-1 text-gray-400 hover:text-white transition-colors duration-200"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Content */}
            <div className="p-4">
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                {content}
              </p>

              {/* Progress Bar */}
              <div className="w-full bg-gray-800 rounded-full h-1 mb-4">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(stepNumber / totalSteps) * 100}%` }}
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onSkip}
                  className="flex-1 px-3 py-2 text-sm text-gray-400 hover:text-white border border-gray-700 rounded-lg hover:border-gray-600 transition-all duration-200"
                >
                  Skip Tour
                </motion.button>
                {!isLastStep ? (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onNext}
                    className="flex-1 px-3 py-2 text-sm bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 flex items-center justify-center gap-1"
                  >
                    Next
                    <ArrowRight className="w-3 h-3" />
                  </motion.button>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onSkip}
                    className="flex-1 px-3 py-2 text-sm bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
                  >
                    Get Started
                  </motion.button>
                )}
              </div>
            </div>

            {/* Arrow pointer */}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2">
              <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-gray-900" />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}