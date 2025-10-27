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
    <div className="bg-card rounded-xl shadow-lg border border-border/50 overflow-hidden mb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 bg-muted/30">
        <div className="flex items-center gap-4 flex-wrap">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-foreground hover:text-primary font-semibold transition-colors group"
          >
            <Filter size={20} className="group-hover:scale-110 transition-transform" />
            <span>{t('grid.filterBy')}</span>
          </button>
          <span className="text-sm text-muted-foreground bg-background px-3 py-1 rounded-full border border-border">
            {t('grid.showingResults', { count: totalResults })}
          </span>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {/* Sort */}
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-foreground whitespace-nowrap">
              {t('grid.sortBy')}:
            </label>
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="px-4 py-2 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring bg-background font-medium min-w-[140px]"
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
              className="flex items-center gap-1.5 hover:bg-destructive hover:text-destructive-foreground hover:border-destructive transition-colors"
            >
              <X size={16} />
              <span className="hidden sm:inline">{t('grid.clearFilters')}</span>
            </Button>
          )}
        </div>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="border-t border-border/50">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6 bg-background/50">
          {/* Service Types */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide flex items-center gap-2">
              <div className="w-1 h-4 bg-primary rounded-full" />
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
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide flex items-center gap-2">
              <div className="w-1 h-4 bg-primary rounded-full" />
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
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide flex items-center gap-2">
              <div className="w-1 h-4 bg-primary rounded-full" />
              {t('grid.minEcoScore')}
            </h4>
            <div className="relative">
              <input
                type="number"
                min="0"
                max="5"
                value={filters.minEcoScore || ''}
                onChange={handleMinEcoScoreChange}
                placeholder={t('grid.minEcoScorePlaceholder')}
                className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-background text-lg font-semibold"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
                ★
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              {t('grid.minEcoScoreHelper')}
            </p>
          </div>
        </div>
        </div>
      )}
    </div>
  );
};
