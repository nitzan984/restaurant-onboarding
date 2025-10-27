import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus } from 'lucide-react';
import { useAppSelector } from '../hooks';
import { RestaurantGrid, FilterControls } from '../components/grid';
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
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">{t('grid.title')}</h1>
          </div>
          <Button onClick={handleAddNew} className="flex items-center gap-2">
            <Plus size={20} />
            {t('nav.onboarding')}
          </Button>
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
