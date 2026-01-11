import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import lt from './lt.json';
import en from './en.json';
import ru from './ru.json';

const resources = {
  lt: { translation: lt },
  en: { translation: en },
  ru: { translation: ru }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'lt',
    debug: false,
    
    detection: {
      order: ['path', 'localStorage', 'navigator', 'htmlTag'],
      lookupFromPathIndex: 0, 
      lookupFromSubdomainIndex: 0,
      caches: ['localStorage'],
      convertDetectedLanguage: (lng: string) => {
        // Handle path-based detection
        if (lng.includes('/')) {
          const pathLang = lng.split('/')[1];
          return ['en', 'ru'].includes(pathLang) ? pathLang : 'lt';
        }
        return ['en', 'ru'].includes(lng) ? lng : 'lt';
      }
    },

    interpolation: {
      escapeValue: false
    },

    react: {
      useSuspense: false
    }
  });

export default i18n;