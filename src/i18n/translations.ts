import enAbout from './en/about.json';
import enCommon from './en/common.json';
import enGallery from './en/gallery.json';
import enGuidelines from './en/guidelines.json';
import enHome from './en/home.json';
import enPayment from './en/payment.json';
import enPricing from './en/pricing.json';
import enTos from './en/tos.json';
import enYch from './en/ych.json';
import esAbout from './es/about.json';
import esCommon from './es/common.json';
import esGallery from './es/gallery.json';
import esGuidelines from './es/guidelines.json';
import esHome from './es/home.json';
import esPayment from './es/payment.json';
import esPricing from './es/pricing.json';
import esTos from './es/tos.json';
import esYch from './es/ych.json';

export type Locale = 'en' | 'es';

const en = {
  ...enCommon,
  ...enHome,
  about: enAbout,
  gallery: enGallery,
  guidelines: enGuidelines,
  payment: enPayment,
  ...enPricing,
  tos: enTos,
  ych: enYch,
};

const es: typeof en = {
  ...esCommon,
  ...esHome,
  about: esAbout,
  gallery: esGallery,
  guidelines: esGuidelines,
  payment: esPayment,
  ...esPricing,
  tos: esTos,
  ych: esYch,
};

export const translations = { en, es };
export type Translations = typeof en;

export function getTranslations(locale: Locale): Translations {
  return translations[locale];
}
