import React from 'react';
import { useTranslation } from 'react-i18next';
import { Leaf, Building2 } from 'lucide-react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from '../ui/Card';
import { Badge } from '../ui';
import type { Restaurant } from '../../types';
import { calculateEcoScore } from '../../utils';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  const { t } = useTranslation();
  const ecoScore = calculateEcoScore(restaurant.ecoFeatures);

  return (
    <Card className="h-full flex flex-col overflow-hidden hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
      {/* Logo or Placeholder */}
      <div className="relative w-full h-48 overflow-hidden">
        {restaurant.logo ? (
          <img
            src={restaurant.logo}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-muted/50 to-muted flex items-center justify-center">
            <Building2 size={64} className="text-muted-foreground/40" />
          </div>
        )}
      </div>

      <CardHeader className="pb-3">
        <CardTitle className="text-xl line-clamp-1">
          {restaurant.name}
        </CardTitle>
        <CardDescription className="flex flex-wrap gap-1.5 mt-2">
          {restaurant.serviceTypes.map((type) => (
            <Badge key={type} variant="info" className="text-xs">
              {t(`serviceTypes.${type}`)}
            </Badge>
          ))}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1 pb-3">
        {/* Eco Features */}
        {restaurant.ecoFeatures.length > 0 && (
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              {t('profileSetup.ecoFeatures')}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {restaurant.ecoFeatures.slice(0, 3).map((feature) => (
                <span 
                  key={feature} 
                  className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-md border border-primary/20"
                >
                  {t(`ecoFeatures.${feature}`)}
                </span>
              ))}
              {restaurant.ecoFeatures.length > 3 && (
                <span className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded-md border border-border">
                  +{restaurant.ecoFeatures.length - 3} {t('grid.more', 'more')}
                </span>
              )}
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter className="pt-0 border-t">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Leaf size={16} className="text-primary" />
            <span>{t('profileSetup.ecoScore')}</span>
          </div>
          <Badge variant="success" className="font-bold text-base px-3 py-1">
            {ecoScore}/5
          </Badge>
        </div>
      </CardFooter>
    </Card>
  );
};
