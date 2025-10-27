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
import { calculateEcoScore, MAX_ECO_SCORE } from '../../utils';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  const { t } = useTranslation();
  const ecoScore = calculateEcoScore(restaurant.ecoFeatures);

  return (
    <Card className="group h-full flex flex-col overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-border/50">
      {/* Logo or Placeholder */}
      <div className="relative w-full h-56 sm:h-64 overflow-hidden bg-gradient-to-br from-muted/30 to-muted/50">
        {restaurant.logo ? (
          <img
            src={restaurant.logo}
            alt={restaurant.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-muted/50 to-muted flex items-center justify-center">
            <Building2 size={72} className="text-muted-foreground/30 group-hover:text-muted-foreground/50 transition-colors" />
          </div>
        )}
        {/* Overlay gradient for better text visibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      <CardHeader className="pb-3 space-y-3">
        <CardTitle className="text-2xl line-clamp-2 group-hover:text-primary transition-colors leading-tight">
          {restaurant.name}
        </CardTitle>
        <CardDescription className="flex flex-wrap gap-2">
          {restaurant.serviceTypes.map((type) => (
            <Badge key={type} variant="info" className="text-xs font-medium">
              {t(`serviceTypes.${type}`)}
            </Badge>
          ))}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1 pb-4">
        {/* Eco Features */}
        {restaurant.ecoFeatures.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="h-px flex-1 bg-border" />
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {t('profileSetup.ecoFeatures')}
              </p>
              <div className="h-px flex-1 bg-border" />
            </div>
            <div className="flex flex-wrap gap-2">
              {restaurant.ecoFeatures.slice(0, 3).map((feature) => (
                <span 
                  key={feature} 
                  className="text-xs px-3 py-1.5 bg-primary/10 text-primary rounded-full border border-primary/20 font-medium hover:bg-primary/20 transition-colors"
                >
                  {t(`ecoFeatures.${feature}`)}
                </span>
              ))}
              {restaurant.ecoFeatures.length > 3 && (
                <span className="text-xs px-3 py-1.5 bg-muted text-muted-foreground rounded-full border border-border font-medium">
                  +{restaurant.ecoFeatures.length - 3} {t('grid.more')}
                </span>
              )}
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter className="pt-4 border-t border-border/50 bg-muted/20">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-full bg-primary/10">
              <Leaf size={18} className="text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">{t('profileSetup.ecoScore')}</p>
              <p className="text-sm font-bold text-foreground">{ecoScore}/{MAX_ECO_SCORE}</p>
            </div>
          </div>
          <Badge variant="success" className="font-bold text-lg px-4 py-2 shadow-sm">
            {ecoScore}★
          </Badge>
        </div>
      </CardFooter>
    </Card>
  );
};
