import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus } from 'lucide-react';
import { useAppSelector } from '../hooks';
import { RestaurantGrid, FilterControls } from '../components/grid';
import { LanguageToggle } from '../components/ui';
import { Button } from '@/components/ui/button';
import { filterRestaurants, sortRestaurants, navigateTo } from '../utils';
import type { FilterOptions, SortOption } from '../types';
import type { RootState } from '../app/store';

export const GridPage: React.FC = () => {
  const { t } = useTranslation();
  const restaurants = useAppSelector((state: RootState) => state.onboarding.restaurants);
  
  const [filters, setFilters] = useState<FilterOptions>({});
  const [sortBy, setSortBy] = useState<SortOption>('ecoScore');

  // Apply filters and sorting
  const displayedRestaurants = useMemo(() => {
    const filtered = filterRestaurants(restaurants, filters);
    return sortRestaurants(filtered, sortBy);
  }, [restaurants, filters, sortBy]);

  const handleAddNew = () => {
    navigateTo('onboarding');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-background relative">
      {/* Language Toggle */}
      <LanguageToggle />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Hero Header */}
        <div className="mb-12">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-6">
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
                {t('grid.title')}
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl">
                {t('grid.subtitle')}
              </p>
            </div>
            <Button 
              onClick={handleAddNew} 
              size="lg"
              className="flex items-center gap-2 shadow-lg hover:shadow-xl transition-shadow"
            >
              <Plus size={20} />
              {t('nav.onboarding')}
            </Button>
          </div>
          <div className="h-1 bg-gradient-to-r from-primary via-primary/50 to-transparent rounded-full" />
        </div>

        {/* Filters */}
        <FilterControls
          filters={filters}
          onFilterChange={setFilters}
          sortBy={sortBy}
          onSortChange={setSortBy}
          totalResults={displayedRestaurants.length}
        />

        {/* Grid */}
        <RestaurantGrid restaurants={displayedRestaurants} />
      </div>
    </div>
  );
};
