import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Restaurant, OnboardingFormData, ContactInfo, ProfileInfo } from '../../types';

interface OnboardingState {
  currentStep: number;
  formData: Partial<OnboardingFormData>;
  restaurants: Restaurant[];
}

const initialState: OnboardingState = {
  currentStep: 1,
  formData: {
    name: '',
    phone: '',
    whatsapp: '',
    email: '',
    serviceTypes: [],
    ecoFeatures: [],
  },
  restaurants: [],
};

const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers: {
    setCurrentStep(state, action: PayloadAction<number>) {
      state.currentStep = action.payload;
    },
    nextStep(state) {
      state.currentStep += 1;
    },
    prevStep(state) {
      state.currentStep -= 1;
    },
    setContactInfo(state, action: PayloadAction<ContactInfo>) {
      state.formData = { ...state.formData, ...action.payload };
    },
    setProfileInfo(state, action: PayloadAction<ProfileInfo>) {
      state.formData = { ...state.formData, ...action.payload };
    },
    submitRestaurant(state) {
      const newRestaurant: Restaurant = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        name: state.formData.name!,
        phone: state.formData.phone!,
        whatsapp: state.formData.whatsapp,
        email: state.formData.email,
        logo: state.formData.logo,
        serviceTypes: state.formData.serviceTypes || [],
        ecoFeatures: state.formData.ecoFeatures || [],
      };
      state.restaurants.push(newRestaurant);
      // Reset form
      state.formData = initialState.formData;
      state.currentStep = 1;
    },
    resetForm(state) {
      state.formData = initialState.formData;
      state.currentStep = 1;
    },
  },
});

export const {
  setCurrentStep,
  nextStep,
  prevStep,
  setContactInfo,
  setProfileInfo,
  submitRestaurant,
  resetForm,
} = onboardingSlice.actions;

export default onboardingSlice.reducer;
