import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { Input, Button } from '../components/form';
import { Card, CardHeader, CardContent, CardFooter } from '../components/ui';
import { contactInfoSchema, type ContactInfoFormData } from '../types/form';
import { useAppDispatch, useAppSelector } from '../hooks';
import { setContactInfo, nextStep } from '../features/onboarding/onboardingSlice';
import type { RootState } from '../app/store';

export const ContactInfoStep: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const formData = useAppSelector((state: RootState) => state.onboarding.formData);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactInfoFormData>({
    resolver: zodResolver(contactInfoSchema),
    defaultValues: {
      name: formData.name || '',
      phone: formData.phone || '',
      whatsapp: formData.whatsapp || '',
      email: formData.email || '',
    },
  });

  const onSubmit = (data: ContactInfoFormData) => {
    dispatch(setContactInfo(data));
    dispatch(nextStep());
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <h2 className="text-2xl font-bold text-gray-900">
          {t('contactInfo.title')}
        </h2>
        <div className="mt-2 h-2 bg-gray-200 rounded-full">
          <div className="h-full w-1/3 bg-blue-600 rounded-full transition-all" />
        </div>
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent>
          <Input
            label={t('contactInfo.restaurantName')}
            placeholder={t('contactInfo.namePlaceholder')}
            error={errors.name?.message}
            {...register('name')}
            required
          />

          <Input
            label={t('contactInfo.phone')}
            type="tel"
            placeholder={t('contactInfo.phonePlaceholder')}
            error={errors.phone?.message}
            {...register('phone')}
            required
          />

          <Input
            label={t('contactInfo.whatsapp')}
            type="tel"
            placeholder={t('contactInfo.whatsappPlaceholder')}
            error={errors.whatsapp?.message}
            {...register('whatsapp')}
          />

          <Input
            label={t('contactInfo.email')}
            type="email"
            placeholder={t('contactInfo.emailPlaceholder')}
            error={errors.email?.message}
            {...register('email')}
          />
        </CardContent>

        <CardFooter className="flex justify-end">
          <Button type="submit">
            {t('common.next')}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};
