import type { ServiceType, EcoFeature } from './restaurant';

/**
 * Service type options
 * 
 * To add new service types:
 * 1. Add the type to ServiceType union in restaurant.ts
 * 2. Add the value to this array
 * 3. Add translations to en.json and es.json under "serviceTypes"
 * 4. The form validation and filters will automatically update
 */
export const SERVICE_TYPES: ServiceType[] = ['dineIn', 'delivery', 'catering'];

/**
 * Eco-friendly feature options
 * 
 * To add new eco features:
 * 1. Add the type to EcoFeature union in restaurant.ts
 * 2. Add the value to this array
 * 3. Add translations to en.json and es.json under "ecoFeatures"
 * 4. The form validation, scoring, and filters will automatically update
 */
export const ECO_FEATURES: EcoFeature[] = [
  'bicycleDelivery',
  'biodegradableStraws',
  'reusableUtensils',
  'compostableContainers',
  'noSingleUsePlastics',
];

/**
 * Maximum eco score (based on number of eco features)
 * Automatically calculated from ECO_FEATURES length
 */
export const MAX_ECO_SCORE = ECO_FEATURES.length;
