import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { Leaf } from 'lucide-react';
import { Button, Checkbox, FileUpload } from '../components/form';
import { Card, CardHeader, CardContent, CardFooter, Badge } from '../components/ui';
import { profileInfoSchema, type ProfileInfoFormData } from '../types/form';
import type { ServiceType, EcoFeature } from '../types';
import { useAppDispatch, useAppSelector } from '../hooks';
import { setProfileInfo, nextStep, prevStep } from '../features/onboarding/onboardingSlice';
import { calculateEcoScore, MAX_ECO_SCORE } from '../utils';
import type { RootState } from '../app/store';

const SERVICE_TYPES: ServiceType[] = ['dineIn', 'delivery', 'catering'];
const ECO_FEATURES: EcoFeature[] = [
  'bicycleDelivery',
  'biodegradableStraws',
  'reusableUtensils',
  'composableContainers',
  'noSingleUsePlastics',
];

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
        <h2 className="text-2xl font-bold text-gray-900">
          {t('profileSetup.title')}
        </h2>
        <div className="mt-2 h-2 bg-gray-200 rounded-full">
          <div className="h-full w-2/3 bg-blue-600 rounded-full transition-all" />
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
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('profileSetup.serviceTypes')}
            </label>
            <p className="text-sm text-gray-500 mb-3">
              {t('profileSetup.serviceTypesDescription')}
            </p>
            <div className="space-y-3">
              {SERVICE_TYPES.map((type) => (
                <Controller
                  key={type}
                  name="serviceTypes"
                  control={control}
                  render={({ field }) => (
                    <Checkbox
                      id={`service-${type}`}
                      label={t(`serviceTypes.${type}`)}
                      checked={field.value?.includes(type)}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        const newValue = checked
                          ? [...(field.value || []), type]
                          : (field.value || []).filter((v) => v !== type);
                        field.onChange(newValue);
                      }}
                    />
                  )}
                />
              ))}
            </div>
            {errors.serviceTypes && (
              <p className="mt-1 text-sm text-red-600">{errors.serviceTypes.message}</p>
            )}
          </div>

          {/* Eco Features */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                {t('profileSetup.ecoFeatures')}
              </label>
              <Badge variant="success" className="flex items-center gap-1">
                <Leaf size={14} />
                {t('profileSetup.ecoScore')}: {ecoScore}/{MAX_ECO_SCORE}
              </Badge>
            </div>
            <p className="text-sm text-gray-500 mb-3">
              {t('profileSetup.ecoFeaturesDescription')}
            </p>
            <div className="space-y-3">
              {ECO_FEATURES.map((feature) => (
                <Controller
                  key={feature}
                  name="ecoFeatures"
                  control={control}
                  render={({ field }) => (
                    <Checkbox
                      id={`eco-${feature}`}
                      label={t(`ecoFeatures.${feature}`)}
                      checked={field.value?.includes(feature)}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        const newValue = checked
                          ? [...(field.value || []), feature]
                          : (field.value || []).filter((v) => v !== feature);
                        field.onChange(newValue);
                      }}
                    />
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
