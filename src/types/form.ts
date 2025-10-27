// Form validation schemas and types
import { z } from 'zod';
import { SERVICE_TYPES, ECO_FEATURES } from './constants';
import type { ServiceType, EcoFeature } from './restaurant';

// Phone validation - supports various formats
export const phoneSchema = z.string()
  .min(10, 'Phone number must be at least 10 digits')
  .regex(/^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/, 'Invalid phone format');

// Step 1: Contact Info validation schema
export const contactInfoSchema = z.object({
  name: z.string().min(2, 'Restaurant name must be at least 2 characters').max(100),
  phone: phoneSchema,
  whatsapp: z.string().optional().or(z.literal('')),
  email: z.string().email('Invalid email format').optional().or(z.literal('')),
});

export type ContactInfoFormData = z.infer<typeof contactInfoSchema>;

// Step 2: Profile Setup validation schema
// Generic - automatically adapts when SERVICE_TYPES or ECO_FEATURES are updated
export const profileInfoSchema = z.object({
  logo: z.string().optional(),
  serviceTypes: z.array(z.enum(SERVICE_TYPES as [ServiceType, ...ServiceType[]])).min(1, 'Select at least one service type'),
  ecoFeatures: z.array(z.enum(ECO_FEATURES as [EcoFeature, ...EcoFeature[]])),
});

export type ProfileInfoFormData = z.infer<typeof profileInfoSchema>;

// Full onboarding form schema
export const onboardingFormSchema = contactInfoSchema.merge(profileInfoSchema);
export type OnboardingFormSchemaType = z.infer<typeof onboardingFormSchema>;
