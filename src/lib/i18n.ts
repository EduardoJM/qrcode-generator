import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import LanguageDetector from "i18next-browser-languagedetector";

import faqPT from "@/locales/pt/faq.json";
import generatorPT from "@/locales/pt/generator.json";
import homePT from "@/locales/pt/home.json";
import navbarPT from "@/locales/pt/navbar.json";

import faqEN from "@/locales/en/faq.json";
import generatorEN from "@/locales/en/generator.json";
import homeEN from "@/locales/en/home.json";
import navbarEN from "@/locales/en/navbar.json";

const resources = {
  en: {
    faq: faqEN,
    generator: generatorEN,
    home: homeEN,
    navbar: navbarEN,
  },
  pt: {
    faq: faqPT,
    generator: generatorPT,
    home: homePT,
    navbar: navbarPT,
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    lng: "pt",
    fallbackLng: "pt",
    debug: false,
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
