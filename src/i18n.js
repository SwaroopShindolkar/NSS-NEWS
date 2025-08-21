import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        welcome: "Welcome to NSS",
        latestNews: "Latest News",
        about: "About Us",
        contact: "Contact",
        LatestNews: "Latest News",
      },
    },
    hi: {
      translation: {
        welcome: "एनएसएस में आपका स्वागत है",
        latestNews: "नवीनतम समाचार",
        about: "हमारे बारे में",
        contact: "संपर्क करें",
        LatestNews: "नवीनतम समाचार ",
      },
    },
    gu: {
      translation: {
        welcome: "એનએસએસ માં આપનું સ્વાગત છે",
        latestNews: "તાજેતરની ખબર",
        about: "અમારા વિશે",
        contact: "સંપર્ક",
        LatestNews: "તાજેતરની ખબર ",
      },
    },
    mr: {
      translation: {
        welcome: "एनएसएस मध्ये आपले स्वागत आहे",
        latestNews: "ताज्या बातम्या",
        about: "आमच्याबद्दल",
        contact: "संपर्क",
        LatestNews: "ताज्या बातम्या ",
      },
    },
  },
  lng: "en", // default language
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
