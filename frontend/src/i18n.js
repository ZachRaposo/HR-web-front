import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import fr from './locales/fr.json';
import zh from './locales/zh.json';

i18n
  .use(initReactI18next) // Pass i18n to react-i18next.
  .init({
    resources: {
      en: { translation: en },
      fr: { translation: fr },
      zh: { translation: zh },
    },
    lng: 'en', // Set default language
    fallbackLng: 'en', // Fallback language if the current language's translation is missing
    interpolation: {
      escapeValue: false, // React already escapes values
    },
  });

export default i18n;
