import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Translations
const resources = {
  en: {
    translation: {
      "Select Language": "Select Language",
      "English": "English",
      "मराठी": "मराठी",
      "हिंदी": "हिंदी",
      "Home": "Home",
      "About Village": "About Village",
      "Members": "Members",
      "Schemes": "Schemes",
      "Complaints": "Complaints",
      "Gallery": "Gallery",
      "Contact": "Contact",
      "Login": "Login",
      "Logout": "Logout",
      "Dashboard": "Dashboard",
      "Screen Reader": "Screen Reader",
      "Skip to Main Content": "Skip to Main Content",
      "Sonaichiwadi Grampanchayat": "Sonaichiwadi Grampanchayat",
      "Taluka: Tuljapur, District: Dharashiv": "Taluka: Tuljapur, District: Dharashiv",
      "Copyright © 2024 Gram Panchayat Sonaichiwadi. All Rights Reserved.": "Copyright © 2024 Gram Panchayat Sonaichiwadi. All Rights Reserved."
    }
  },
  mr: {
    translation: {
      "Select Language": "भाषा निवडा",
      "English": "English",
      "मराठी": "मराठी",
      "हिंदी": "हिंदी",
      "Home": "मुख्यपृष्ठ",
      "About Village": "गावाबद्दल",
      "Members": "सदस्य",
      "Schemes": "योजना",
      "Complaints": "तक्रारी",
      "Gallery": "गॅलरी",
      "Contact": "संपर्क",
      "Login": "लॉगिन",
      "Logout": "लॉगआउट",
      "Dashboard": "डॅशबोर्ड",
      "Screen Reader": "स्क्रीन रीडर",
      "Skip to Main Content": "मुख्य आशयावर जा",
      "Sonaichiwadi Grampanchayat": "सोनाईचीवाडी ग्रामपंचायत",
      "Taluka: Tuljapur, District: Dharashiv": "तालुका: तुळजापूर, जिल्हा: धाराशिव",
      "Copyright © 2024 Gram Panchayat Sonaichiwadi. All Rights Reserved.": "कॉपीराइट © २०२४ ग्रामपंचायत सोनाईचीवाडी. सर्व हक्क राखीव."
    }
  },
  hi: {
    translation: {
      "Select Language": "भाषा चुनें",
      "English": "English",
      "मराठी": "मराठी",
      "हिंदी": "हिंदी",
      "Home": "मुख्य पृष्ठ",
      "About Village": "गाँव के बारे में",
      "Members": "सदस्य",
      "Schemes": "योजनाएं",
      "Complaints": "शिकायतें",
      "Gallery": "गैलरी",
      "Contact": "संपर्क",
      "Login": "लॉगिन",
      "Logout": "लॉगआउट",
      "Dashboard": "डैशबोर्ड",
      "Screen Reader": "स्क्रीन रीडर",
      "Skip to Main Content": "मुख्य सामग्री पर जाएं",
      "Sonaichiwadi Grampanchayat": "सोनाईचीवाडी ग्रामपंचायत",
      "Taluka: Tuljapur, District: Dharashiv": "तालुका: तुलजापुर, जिला: धाराशिव",
      "Copyright © 2024 Gram Panchayat Sonaichiwadi. All Rights Reserved.": "कॉपीराइट © 2024 ग्राम पंचायत सोनाईचीवाडी। सर्वाधिकार सुरक्षित।"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", // default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
