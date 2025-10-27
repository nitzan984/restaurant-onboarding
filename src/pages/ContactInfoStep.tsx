import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardContent, CardFooter } from '../components/ui';
import { createContactInfoSchema, type ContactInfoFormData } from '../types/form';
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
    resolver: zodResolver(createContactInfoSchema(t)),
    mode: 'onChange', // Enable real-time validation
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
    <Card className="max-w-2xl mx-auto shadow-xl border-border/50">
      <CardHeader className="space-y-4 pb-8">
        <div className="space-y-2">
          <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full border border-primary/20">
            {t('common.step', { current: 1, total: 3 })}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            {t('contactInfo.title')}
          </h2>
        </div>
        <div className="relative h-3 bg-secondary rounded-full overflow-hidden shadow-inner">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent" />
          <div className="h-full w-1/3 bg-gradient-to-r from-primary to-primary/80 rounded-full transition-all duration-500 shadow-lg" />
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
              aria-invalid={errors.name ? 'true' : 'false'}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            {errors.name && (
              <div id="name-error" className="flex items-center gap-1.5 text-sm font-medium text-destructive animate-in fade-in slide-in-from-top-1">
                <AlertCircle size={16} />
                <span>{errors.name.message}</span>
              </div>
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
              aria-invalid={errors.phone ? 'true' : 'false'}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
            />
            {errors.phone && (
              <div id="phone-error" className="flex items-center gap-1.5 text-sm font-medium text-destructive animate-in fade-in slide-in-from-top-1">
                <AlertCircle size={16} />
                <span>{errors.phone.message}</span>
              </div>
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
              aria-invalid={errors.whatsapp ? 'true' : 'false'}
              aria-describedby={errors.whatsapp ? 'whatsapp-error' : undefined}
            />
            {errors.whatsapp && (
              <div id="whatsapp-error" className="flex items-center gap-1.5 text-sm font-medium text-destructive animate-in fade-in slide-in-from-top-1">
                <AlertCircle size={16} />
                <span>{errors.whatsapp.message}</span>
              </div>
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
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && (
              <div id="email-error" className="flex items-center gap-1.5 text-sm font-medium text-destructive animate-in fade-in slide-in-from-top-1">
                <AlertCircle size={16} />
                <span>{errors.email.message}</span>
              </div>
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
