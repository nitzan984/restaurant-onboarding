import React from 'react';
import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';

export const LanguageToggle: React.FC = () => {
  const { i18n, t } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'es' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50">
      <button
      onClick={toggleLanguage}
      className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-card hover:bg-accent transition-all border border-border shadow-lg hover:shadow-xl backdrop-blur-sm"
      aria-label={t('common.toggleLanguage')}
    >
      <Languages size={18} className="text-primary" />
      <span className="text-sm font-semibold">
        {i18n.language === 'en' ? 'ES' : 'EN'}
      </span>
    </button>
    </div>
  );
};
