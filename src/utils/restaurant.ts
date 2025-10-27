import type { Restaurant, EcoFeature, FilterOptions, SortOption, SortDirection } from '../types';
import { MAX_ECO_SCORE } from '../types/constants';

/**
 * Calculate eco score based on number of selected eco features
 * Extensible design: can add similar functions for accessibility score, nutrition score, etc.
 */
export function calculateEcoScore(ecoFeatures: EcoFeature[]): number {
  return ecoFeatures.length;
}

// Re-export MAX_ECO_SCORE for convenience
export { MAX_ECO_SCORE };

/**
 * Filter restaurants based on filter options
 * Extensible: add more filter criteria as needed
 */
export function filterRestaurants(
  restaurants: Restaurant[],
  filters: FilterOptions
): Restaurant[] {
  return restaurants.filter((restaurant) => {
    // Filter by service types
    if (filters.serviceTypes && filters.serviceTypes.length > 0) {
      const hasServiceType = filters.serviceTypes.some((type) =>
        restaurant.serviceTypes.includes(type)
      );
      if (!hasServiceType) return false;
    }

    // Filter by eco features
    if (filters.ecoFeatures && filters.ecoFeatures.length > 0) {
      const hasEcoFeature = filters.ecoFeatures.some((feature) =>
        restaurant.ecoFeatures.includes(feature)
      );
      if (!hasEcoFeature) return false;
    }

    // Filter by minimum eco score
    if (filters.minEcoScore !== undefined) {
      const ecoScore = calculateEcoScore(restaurant.ecoFeatures);
      if (ecoScore < filters.minEcoScore) return false;
    }

    return true;
  });
}

/**
 * Sort restaurants by specified option
 * Extensible: add more sort options as needed
 */
export function sortRestaurants(
  restaurants: Restaurant[],
  sortBy: SortOption,
  direction: SortDirection = 'desc'
): Restaurant[] {
  const sorted = [...restaurants].sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case 'ecoScore': {
        const scoreA = calculateEcoScore(a.ecoFeatures);
        const scoreB = calculateEcoScore(b.ecoFeatures);
        comparison = scoreA - scoreB;
        break;
      }
      case 'name':
        comparison = a.name.localeCompare(b.name);
        break;
      case 'createdAt':
        comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        break;
    }

    return direction === 'asc' ? comparison : -comparison;
  });

  return sorted;
}

/**
 * Format phone number for display
 */
export function formatPhoneNumber(phone: string): string {
  // Basic formatting - can be enhanced based on locale
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  return phone;
}

/**
 * Convert image file to base64 string
 */
export function imageToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
