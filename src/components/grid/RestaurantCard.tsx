import React from 'react';
import { useTranslation } from 'react-i18next';
import { Leaf, Building2 } from 'lucide-react';
import { Card, CardContent, Badge } from '../ui';
import type { Restaurant } from '../../types';
import { calculateEcoScore } from '../../utils';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  const { t } = useTranslation();
  const ecoScore = calculateEcoScore(restaurant.ecoFeatures);

  return (
    <Card className="h-full hover:shadow-lg transition-shadow">
      <CardContent className="p-4">
        {/* Logo or Placeholder */}
        <div className="mb-4">
          {restaurant.logo ? (
            <img
              src={restaurant.logo}
              alt={restaurant.name}
              className="w-full h-40 object-cover rounded-lg"
            />
          ) : (
            <div className="w-full h-40 bg-gray-100 rounded-lg flex items-center justify-center">
              <Building2 size={48} className="text-gray-400" />
            </div>
          )}
        </div>

        {/* Restaurant Name */}
        <h3 className="text-lg font-bold text-gray-900 mb-2 truncate">
          {restaurant.name}
        </h3>

        {/* Service Types */}
        <div className="mb-3">
          <div className="flex flex-wrap gap-1">
            {restaurant.serviceTypes.map((type) => (
              <Badge key={type} variant="info" className="text-xs">
                {t(`serviceTypes.${type}`)}
              </Badge>
            ))}
          </div>
        </div>

        {/* Eco Score */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-200">
          <div className="flex items-center gap-2">
            <Leaf size={16} className="text-green-600" />
            <span className="text-sm font-medium text-gray-700">
              {t('profileSetup.ecoScore')}
            </span>
          </div>
          <Badge variant="success" className="font-bold">
            {ecoScore}
          </Badge>
        </div>

        {/* Eco Features - Show first 2 */}
        {restaurant.ecoFeatures.length > 0 && (
          <div className="mt-2">
            <div className="flex flex-wrap gap-1">
              {restaurant.ecoFeatures.slice(0, 2).map((feature) => (
                <span key={feature} className="text-xs text-gray-600">
                  {t(`ecoFeatures.${feature}`)}
                </span>
              ))}
              {restaurant.ecoFeatures.length > 2 && (
                <span className="text-xs text-gray-500">
                  +{restaurant.ecoFeatures.length - 2}
                </span>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
