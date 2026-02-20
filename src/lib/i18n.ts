import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import commonEn from '../locales/en/common.json';
import commonAr from '../locales/ar/common.json';
import servicesEn from '../locales/en/services.json';
import servicesAr from '../locales/ar/services.json';
import formsEn from '../locales/en/forms.json';
import formsAr from '../locales/ar/forms.json';
import assessmentEn from '../locales/en/assessment.json';
import assessmentAr from '../locales/ar/assessment.json';
import blogEn from '../locales/en/blog.json';
import blogAr from '../locales/ar/blog.json';

const resources = {
  en: {
    common: commonEn,
    services: servicesEn,
    forms: formsEn,
    assessment: assessmentEn,
    blog: blogEn,
  },
  ar: {
    common: commonAr,
    services: servicesAr,
    forms: formsAr,
    assessment: assessmentAr,
    blog: blogAr,
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    defaultNS: 'common',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
