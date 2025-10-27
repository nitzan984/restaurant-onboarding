import React from 'react';
import { useAppSelector } from '../hooks';
import { LanguageToggle } from '../components/ui';
import { ContactInfoStep } from './ContactInfoStep';
import { ProfileSetupStep } from './ProfileSetupStep';
import { ConfirmationStep } from './ConfirmationStep';
import type { RootState } from '../app/store';

export const OnboardingPage: React.FC = () => {
  const currentStep = useAppSelector((state: RootState) => state.onboarding.currentStep);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <LanguageToggle />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {currentStep === 1 && <ContactInfoStep />}
        {currentStep === 2 && <ProfileSetupStep />}
        {currentStep === 3 && <ConfirmationStep />}
      </div>
    </div>
  );
};
