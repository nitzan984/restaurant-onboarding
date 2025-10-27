// Core restaurant types - designed to be extensible for additional feature categories

export type ServiceType = 'dineIn' | 'delivery' | 'catering';

export type EcoFeature = 
  | 'bicycleDelivery'
  | 'biodegradableStraws'
  | 'reusableUtensils'
  | 'compostableContainers'
  | 'noSingleUsePlastics';

// Extensible feature score system - can add accessibility, nutrition, etc.
export interface FeatureScore {
  category: string; // e.g., 'eco', 'accessibility', 'nutrition'
  score: number;
  maxScore: number;
}

export interface ContactInfo {
  name: string;
  phone: string;
  whatsapp?: string;
  email?: string;
}

export interface ProfileInfo {
  logo?: string; // base64 or URL
  serviceTypes: ServiceType[];
  ecoFeatures: EcoFeature[];
}

export interface Restaurant extends ContactInfo, ProfileInfo {
  id: string;
  createdAt: string;
  // Future extensibility: add more feature arrays here
  // accessibilityFeatures?: AccessibilityFeature[];
  // nutritionFeatures?: NutritionFeature[];
}

export interface OnboardingFormData extends ContactInfo, ProfileInfo {}

// Filter and sort options
export interface FilterOptions {
  serviceTypes?: ServiceType[];
  ecoFeatures?: EcoFeature[];
  minEcoScore?: number;
  // Future: minAccessibilityScore, etc.
}

export type SortOption = 'ecoScore' | 'name' | 'createdAt';
export type SortDirection = 'asc' | 'desc';
