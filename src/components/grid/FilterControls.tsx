import React from 'react';
import { useTranslation } from 'react-i18next';
import { Filter, X } from 'lucide-react';
import { Checkbox, Button } from '../form';
import type { FilterOptions, ServiceType, EcoFeature, SortOption } from '../../types';

const SERVICE_TYPES: ServiceType[] = ['dineIn', 'delivery', 'catering'];
const ECO_FEATURES: EcoFeature[] = [
  'bicycleDelivery',
  'biodegradableStraws',
  'reusableUtensils',
  'composableContainers',
  'noSingleUsePlastics',
];

interface FilterControlsProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
  sortBy: SortOption;
  onSortChange: (sortBy: SortOption) => void;
  totalResults: number;
}

export const FilterControls: React.FC<FilterControlsProps> = ({
  filters,
  onFilterChange,
  sortBy,
  onSortChange,
  totalResults,
}) => {
  const { t } = useTranslation();
  const [showFilters, setShowFilters] = React.useState(false);

  const handleServiceTypeChange = (type: ServiceType, checked: boolean) => {
    const current = filters.serviceTypes || [];
    const newServiceTypes = checked
      ? [...current, type]
      : current.filter((t) => t !== type);
    
    onFilterChange({
      ...filters,
      serviceTypes: newServiceTypes.length > 0 ? newServiceTypes : undefined,
    });
  };

  const handleEcoFeatureChange = (feature: EcoFeature, checked: boolean) => {
    const current = filters.ecoFeatures || [];
    const newEcoFeatures = checked
      ? [...current, feature]
      : current.filter((f) => f !== feature);
    
    onFilterChange({
      ...filters,
      ecoFeatures: newEcoFeatures.length > 0 ? newEcoFeatures : undefined,
    });
  };

  const handleMinEcoScoreChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value ? parseInt(e.target.value, 10) : undefined;
    onFilterChange({
      ...filters,
      minEcoScore: value,
    });
  };

  const clearFilters = () => {
    onFilterChange({});
  };

  const hasActiveFilters = 
    (filters.serviceTypes && filters.serviceTypes.length > 0) ||
    (filters.ecoFeatures && filters.ecoFeatures.length > 0) ||
    filters.minEcoScore !== undefined;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-gray-700 hover:text-gray-900"
          >
            <Filter size={20} />
            <span className="font-medium">{t('grid.filterBy')}</span>
          </button>
          <span className="text-sm text-gray-500">
            {t('grid.showingResults', { count: totalResults })}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Sort */}
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">
              {t('grid.sortBy')}:
            </label>
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="ecoScore">{t('sort.ecoScore')}</option>
              <option value="name">{t('sort.name')}</option>
              <option value="createdAt">{t('sort.createdAt')}</option>
            </select>
          </div>

          {hasActiveFilters && (
            <Button
              variant="outline"
              size="sm"
              onClick={clearFilters}
              className="flex items-center gap-1"
            >
              <X size={16} />
              {t('grid.clearFilters')}
            </Button>
          )}
        </div>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-gray-200">
          {/* Service Types */}
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-3">
              {t('profileSetup.serviceTypes')}
            </h4>
            <div className="space-y-2">
              {SERVICE_TYPES.map((type) => (
                <Checkbox
                  key={type}
                  id={`filter-service-${type}`}
                  label={t(`serviceTypes.${type}`)}
                  checked={filters.serviceTypes?.includes(type) || false}
                  onChange={(e) => handleServiceTypeChange(type, e.target.checked)}
                />
              ))}
            </div>
          </div>

          {/* Eco Features */}
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-3">
              {t('profileSetup.ecoFeatures')}
            </h4>
            <div className="space-y-2">
              {ECO_FEATURES.map((feature) => (
                <Checkbox
                  key={feature}
                  id={`filter-eco-${feature}`}
                  label={t(`ecoFeatures.${feature}`)}
                  checked={filters.ecoFeatures?.includes(feature) || false}
                  onChange={(e) => handleEcoFeatureChange(feature, e.target.checked)}
                />
              ))}
            </div>
          </div>

          {/* Minimum Eco Score */}
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-3">
              {t('grid.minEcoScore')}
            </h4>
            <input
              type="number"
              min="0"
              max="5"
              value={filters.minEcoScore || ''}
              onChange={handleMinEcoScoreChange}
              placeholder="0-5"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      )}
    </div>
  );
};
