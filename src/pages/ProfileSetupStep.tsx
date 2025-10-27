import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { Leaf } from 'lucide-react';
import { FileUpload } from '../components/form';
import { Card, CardHeader, CardContent, CardFooter, Badge } from '../components/ui';
import { Checkbox } from '../components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { profileInfoSchema, type ProfileInfoFormData } from '../types/form';
import { SERVICE_TYPES, ECO_FEATURES } from '../types/constants';
import { useAppDispatch, useAppSelector } from '../hooks';
import { setProfileInfo, nextStep, prevStep } from '../features/onboarding/onboardingSlice';
import { calculateEcoScore, MAX_ECO_SCORE } from '../utils';
import type { RootState } from '../app/store';

export const ProfileSetupStep: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const formData = useAppSelector((state: RootState) => state.onboarding.formData);

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ProfileInfoFormData>({
    resolver: zodResolver(profileInfoSchema),
    defaultValues: {
      logo: formData.logo || '',
      serviceTypes: formData.serviceTypes || [],
      ecoFeatures: formData.ecoFeatures || [],
    },
  });

  const selectedEcoFeatures = watch('ecoFeatures') || [];
  const ecoScore = calculateEcoScore(selectedEcoFeatures);

  const onSubmit = (data: ProfileInfoFormData) => {
    dispatch(setProfileInfo(data));
    dispatch(nextStep());
  };

  const handleBack = () => {
    dispatch(prevStep());
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <h2 className="text-2xl font-bold text-foreground">
          {t('profileSetup.title')}
        </h2>
        <div className="mt-2 h-2 bg-secondary rounded-full">
          <div className="h-full w-2/3 bg-primary rounded-full transition-all" />
        </div>
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent>
          {/* Logo Upload */}
          <Controller
            name="logo"
            control={control}
            render={({ field }) => (
              <FileUpload
                label={t('profileSetup.uploadLogo')}
                description={t('profileSetup.uploadDescription')}
                value={field.value}
                onChange={field.onChange}
                error={errors.logo?.message}
              />
            )}
          />

          {/* Service Types */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-foreground mb-2">
              {t('profileSetup.serviceTypes')}
            </label>
            <p className="text-sm text-muted-foreground mb-3">
              {t('profileSetup.serviceTypesDescription')}
            </p>
            <div className="space-y-3">
              {SERVICE_TYPES.map((type) => (
                <Controller
                  key={type}
                  name="serviceTypes"
                  control={control}
                  render={({ field }) => (
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id={`service-${type}`}
                        checked={field.value?.includes(type)}
                        onCheckedChange={(checked) => {
                          const newValue = checked
                            ? [...(field.value || []), type]
                            : (field.value || []).filter((v) => v !== type);
                          field.onChange(newValue);
                        }}
                      />
                      <label 
                        htmlFor={`service-${type}`} 
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                      >
                        {t(`serviceTypes.${type}`)}
                      </label>
                    </div>
                  )}
                />
              ))}
            </div>
            {errors.serviceTypes && (
              <p className="mt-1 text-sm text-destructive">{errors.serviceTypes.message}</p>
            )}
          </div>

          {/* Eco Features */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-foreground">
                {t('profileSetup.ecoFeatures')}
              </label>
              <Badge variant="success" className="flex items-center gap-1">
                <Leaf size={14} />
                {t('profileSetup.ecoScore')}: {ecoScore}/{MAX_ECO_SCORE}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              {t('profileSetup.ecoFeaturesDescription')}
            </p>
            <div className="space-y-3">
              {ECO_FEATURES.map((feature) => (
                <Controller
                  key={feature}
                  name="ecoFeatures"
                  control={control}
                  render={({ field }) => (
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id={`eco-${feature}`}
                        checked={field.value?.includes(feature)}
                        onCheckedChange={(checked) => {
                          const newValue = checked
                            ? [...(field.value || []), feature]
                            : (field.value || []).filter((v) => v !== feature);
                          field.onChange(newValue);
                        }}
                      />
                      <label 
                        htmlFor={`eco-${feature}`} 
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                      >
                        {t(`ecoFeatures.${feature}`)}
                      </label>
                    </div>
                  )}
                />
              ))}
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex justify-between">
          <Button type="button" variant="outline" onClick={handleBack}>
            {t('common.back')}
          </Button>
          <Button type="submit">
            {t('common.next')}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};
