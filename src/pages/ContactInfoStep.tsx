import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
        <h2 className="text-2xl font-bold text-foreground">
          {t('contactInfo.title')}
        </h2>
        <div className="mt-2 h-2 bg-secondary rounded-full">
          <div className="h-full w-1/3 bg-primary rounded-full transition-all" />
        </div>
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              {t('contactInfo.restaurantName')}
            </label>
            <Input
              id="name"
              placeholder={t('contactInfo.namePlaceholder')}
              className={errors.name && 'border-destructive focus-visible:ring-destructive'}
              {...register('name')}
              required
            />
            {errors.name && (
              <p className="text-sm font-medium text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="phone" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              {t('contactInfo.phone')}
            </label>
            <Input
              id="phone"
              type="tel"
              placeholder={t('contactInfo.phonePlaceholder')}
              className={errors.phone && 'border-destructive focus-visible:ring-destructive'}
              {...register('phone')}
              required
            />
            {errors.phone && (
              <p className="text-sm font-medium text-destructive">{errors.phone.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="whatsapp" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              {t('contactInfo.whatsapp')}
              <span className="text-muted-foreground text-xs ml-1.5 font-normal">
                {t('common.optional')}
              </span>
            </label>
            <Input
              id="whatsapp"
              type="tel"
              placeholder={t('contactInfo.whatsappPlaceholder')}
              className={errors.whatsapp && 'border-destructive focus-visible:ring-destructive'}
              {...register('whatsapp')}
            />
            {errors.whatsapp && (
              <p className="text-sm font-medium text-destructive">{errors.whatsapp.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              {t('contactInfo.email')}
              <span className="text-muted-foreground text-xs ml-1.5 font-normal">
                {t('common.optional')}
              </span>
            </label>
            <Input
              id="email"
              type="email"
              placeholder={t('contactInfo.emailPlaceholder')}
              className={errors.email && 'border-destructive focus-visible:ring-destructive'}
              {...register('email')}
            />
            {errors.email && (
              <p className="text-sm font-medium text-destructive">{errors.email.message}</p>
            )}
          </div>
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
