import React from 'react';
import { useTranslation } from 'react-i18next';
import { RestaurantCard } from './RestaurantCard';
import type { Restaurant } from '../../types';

interface RestaurantGridProps {
  restaurants: Restaurant[];
}

export const RestaurantGrid: React.FC<RestaurantGridProps> = ({ restaurants }) => {
  const { t } = useTranslation();

  if (restaurants.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg mb-2">{t('grid.noRestaurants')}</p>
        <p className="text-muted-foreground/70">{t('grid.addFirst')}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {restaurants.map((restaurant) => (
        <RestaurantCard key={restaurant.id} restaurant={restaurant} />
      ))}
    </div>
  );
};
