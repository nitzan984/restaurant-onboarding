import React from 'react';
import { useAppSelector } from '../hooks';
import { ContactInfoStep } from './ContactInfoStep';
import { ProfileSetupStep } from './ProfileSetupStep';
import { ConfirmationStep } from './ConfirmationStep';
import type { RootState } from '../app/store';

export const OnboardingPage: React.FC = () => {
  const currentStep = useAppSelector((state: RootState) => state.onboarding.currentStep);

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {currentStep === 1 && <ContactInfoStep />}
        {currentStep === 2 && <ProfileSetupStep />}
        {currentStep === 3 && <ConfirmationStep />}
      </div>
    </div>
  );
};
