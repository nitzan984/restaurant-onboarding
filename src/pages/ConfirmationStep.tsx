import React from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle, Leaf, Phone, Mail, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent, CardFooter, Badge } from '../components/ui';
import { useAppDispatch, useAppSelector } from '../hooks';
import { submitRestaurant, prevStep } from '../features/onboarding/onboardingSlice';
import { calculateEcoScore, navigateTo } from '../utils';
import type { RootState } from '../app/store';

export const ConfirmationStep: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const formData = useAppSelector((state: RootState) => state.onboarding.formData);
  const [submitted, setSubmitted] = React.useState(false);

  const ecoScore = calculateEcoScore(formData.ecoFeatures || []);

  const handleSubmit = () => {
    dispatch(submitRestaurant());
    setSubmitted(true);
  };

  const handleBack = () => {
    dispatch(prevStep());
  };

  const handleEdit = () => {
    dispatch(prevStep());
  };

  if (submitted) {
    return (
      <Card className="max-w-2xl mx-auto text-center">
        <CardContent className="py-12">
          <CheckCircle size={64} className="mx-auto text-primary mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-2">
            {t('confirmation.submitSuccess')}
          </h2>
          <p className="text-muted-foreground mb-6">
            {formData.name}
          </p>
          <Button
            onClick={() => navigateTo('grid')}
          >
            {t('grid.title')}
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <h2 className="text-2xl font-bold text-foreground">
          {t('confirmation.title')}
        </h2>
        <p className="text-muted-foreground mt-1">{t('confirmation.reviewInfo')}</p>
        <div className="mt-2 h-2 bg-secondary rounded-full">
          <div className="h-full w-full bg-primary rounded-full transition-all" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Contact Details */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-foreground">
              {t('confirmation.contactDetails')}
            </h3>
            <Button
              variant="outline"
              size="sm"
              onClick={handleEdit}
            >
              {t('common.edit')}
            </Button>
          </div>
          <div className="bg-secondary/50 rounded-lg p-4 space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">{t('contactInfo.restaurantName')}</p>
              <p className="font-medium text-foreground">{formData.name}</p>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={16} className="text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">{t('contactInfo.phone')}</p>
                <p className="font-medium text-foreground">{formData.phone}</p>
              </div>
            </div>
            {formData.whatsapp && (
              <div className="flex items-center gap-2">
                <MessageCircle size={16} className="text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">{t('contactInfo.whatsapp')}</p>
                  <p className="font-medium text-foreground">{formData.whatsapp}</p>
                </div>
              </div>
            )}
            {formData.email && (
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">{t('contactInfo.email')}</p>
                  <p className="font-medium text-foreground">{formData.email}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Profile Details */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-foreground">
              {t('confirmation.profileDetails')}
            </h3>
            <Button
              variant="outline"
              size="sm"
              onClick={handleEdit}
            >
              {t('common.edit')}
            </Button>
          </div>
          <div className="bg-secondary/50 rounded-lg p-4 space-y-4">
            {/* Logo */}
            {formData.logo && (
              <div>
                <p className="text-sm text-muted-foreground mb-2">{t('profileSetup.uploadLogo')}</p>
                <img
                  src={formData.logo}
                  alt="Restaurant logo"
                  className="w-24 h-24 object-cover rounded-lg border-2 border-border"
                />
              </div>
            )}

            {/* Service Types */}
            <div>
              <p className="text-sm text-muted-foreground mb-2">{t('profileSetup.serviceTypes')}</p>
              <div className="flex flex-wrap gap-2">
                {formData.serviceTypes?.map((type) => (
                  <Badge key={type} variant="info">
                    {t(`serviceTypes.${type}`)}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Eco Features */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <p className="text-sm text-muted-foreground">{t('profileSetup.ecoFeatures')}</p>
                <Badge variant="success" className="flex items-center gap-1">
                  <Leaf size={12} />
                  {ecoScore}
                </Badge>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.ecoFeatures?.map((feature) => (
                  <Badge key={feature} variant="success">
                    {t(`ecoFeatures.${feature}`)}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex justify-between">
        <Button type="button" variant="outline" onClick={handleBack}>
          {t('common.back')}
        </Button>
        <Button type="button" onClick={handleSubmit}>
          {t('common.submit')}
        </Button>
      </CardFooter>
    </Card>
  );
};
