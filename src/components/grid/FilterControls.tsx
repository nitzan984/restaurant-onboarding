import React from 'react';
import { useTranslation } from 'react-i18next';
import { Filter, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '../ui/checkbox';
import type { FilterOptions, SortOption, ServiceType, EcoFeature } from '../../types';
import { SERVICE_TYPES, ECO_FEATURES } from '../../types/constants';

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
    <div className="bg-card rounded-lg shadow-md p-4 mb-6 border border-border">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-foreground hover:text-primary"
          >
            <Filter size={20} />
            <span className="font-medium">{t('grid.filterBy')}</span>
          </button>
          <span className="text-sm text-muted-foreground">
            {t('grid.showingResults', { count: totalResults })}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Sort */}
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-foreground">
              {t('grid.sortBy')}:
            </label>
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="px-3 py-1.5 border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring bg-background"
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-border">
          {/* Service Types */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">
              {t('profileSetup.serviceTypes')}
            </h4>
            <div className="space-y-2">
              {SERVICE_TYPES.map((type) => (
                <div key={type} className="flex items-center space-x-2">
                  <Checkbox
                    id={`filter-service-${type}`}
                    checked={filters.serviceTypes?.includes(type) || false}
                    onCheckedChange={(checked) => handleServiceTypeChange(type, checked as boolean)}
                  />
                  <label 
                    htmlFor={`filter-service-${type}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {t(`serviceTypes.${type}`)}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Eco Features */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">
              {t('profileSetup.ecoFeatures')}
            </h4>
            <div className="space-y-2">
              {ECO_FEATURES.map((feature) => (
                <div key={feature} className="flex items-center space-x-2">
                  <Checkbox
                    id={`filter-eco-${feature}`}
                    checked={filters.ecoFeatures?.includes(feature) || false}
                    onCheckedChange={(checked) => handleEcoFeatureChange(feature, checked as boolean)}
                  />
                  <label 
                    htmlFor={`filter-eco-${feature}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {t(`ecoFeatures.${feature}`)}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Minimum Eco Score */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">
              {t('grid.minEcoScore')}
            </h4>
            <input
              type="number"
              min="0"
              max="5"
              value={filters.minEcoScore || ''}
              onChange={handleMinEcoScoreChange}
              placeholder="0-5"
              className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring bg-background"
            />
          </div>
        </div>
      )}
    </div>
  );
};
