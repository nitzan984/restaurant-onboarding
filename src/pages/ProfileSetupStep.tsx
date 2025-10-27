import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { Leaf, AlertCircle } from 'lucide-react';
import { FileUpload } from '../components/form';
import { Card, CardHeader, CardContent, CardFooter, Badge } from '../components/ui';
import { Checkbox } from '../components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { createProfileInfoSchema, type ProfileInfoFormData } from '../types/form';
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
    resolver: zodResolver(createProfileInfoSchema(t)),
    mode: 'onChange', // Enable real-time validation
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
    <Card className="max-w-2xl mx-auto shadow-xl border-border/50">
      <CardHeader className="space-y-4 pb-8">
        <div className="space-y-2">
          <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full border border-primary/20">
            {t('common.step', { current: 2, total: 3 })}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            {t('profileSetup.title')}
          </h2>
        </div>
        <div className="relative h-3 bg-secondary rounded-full overflow-hidden shadow-inner">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent" />
          <div className="h-full w-2/3 bg-gradient-to-r from-primary to-primary/80 rounded-full transition-all duration-500 shadow-lg" />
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
              <div className="flex items-center gap-1.5 mt-2 text-sm font-medium text-destructive animate-in fade-in slide-in-from-top-1">
                <AlertCircle size={16} />
                <span>{errors.serviceTypes.message}</span>
              </div>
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
