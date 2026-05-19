import { useState, useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';

export function useOnboarding() {
  const [hasSeenOnboarding, setHasSeenOnboarding] = useLocalStorage('hasSeenOnboarding', false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isOnboardingActive, setIsOnboardingActive] = useState(false);

  useEffect(() => {
    if (!hasSeenOnboarding) {
      setIsOnboardingActive(true);
    }
  }, [hasSeenOnboarding]);

  const nextStep = () => {
    setCurrentStep(prev => prev + 1);
  };

  const skipOnboarding = () => {
    setIsOnboardingActive(false);
    setHasSeenOnboarding(true);
  };

  const completeOnboarding = () => {
    setIsOnboardingActive(false);
    setHasSeenOnboarding(true);
  };

  return {
    isOnboardingActive,
    currentStep,
    nextStep,
    skipOnboarding,
    completeOnboarding,
  };
}