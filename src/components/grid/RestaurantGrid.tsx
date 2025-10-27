import React from 'react';
import { useTranslation } from 'react-i18next';
import { Building2 } from 'lucide-react';
import { RestaurantCard } from './RestaurantCard';
import type { Restaurant } from '../../types';

interface RestaurantGridProps {
  restaurants: Restaurant[];
}

export const RestaurantGrid: React.FC<RestaurantGridProps> = ({ restaurants }) => {
  const { t } = useTranslation();

  if (restaurants.length === 0) {
    return (
      <div className="text-center py-20 px-4">
        <div className="max-w-md mx-auto space-y-4">
          <div className="w-20 h-20 mx-auto rounded-full bg-muted flex items-center justify-center">
            <Building2 size={40} className="text-muted-foreground" />
          </div>
          <h3 className="text-2xl font-semibold text-foreground">{t('grid.noRestaurants')}</h3>
          <p className="text-muted-foreground text-base">{t('grid.addFirst')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
      {restaurants.map((restaurant) => (
        <RestaurantCard key={restaurant.id} restaurant={restaurant} />
      ))}
    </div>
  );
};
