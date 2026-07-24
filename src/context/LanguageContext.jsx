import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    dashboard: 'Dashboard',
    bookings: 'Bookings',
    vehicles: 'Vehicles',
    earnings: 'Earnings',
    incomingRequests: 'Incoming Requests',
    profile: 'Profile',
    logout: 'Logout',
    welcome: 'Welcome back to FixMyRide',
    emergencySos: 'Emergency SOS Request',
    needAssistance: 'Need Emergency Assistance?',
    selectIssue: 'Select breakdown issue details...',
    aiAssistant: 'AI Diagnostic Assistant',
    liveChat: 'Live Support Chat'
  },
  hi: {
    dashboard: 'डैशबोर्ड',
    bookings: 'मेरी बुकिंग्स',
    vehicles: 'मेरी गाड़ियां',
    earnings: 'कुल कमाई',
    incomingRequests: 'आने वाले अनुरोध',
    profile: 'प्रोफ़ाइल विवरण',
    logout: 'लॉगआउट',
    welcome: 'FixMyRide में आपका स्वागत है',
    emergencySos: 'आपातकालीन एसओएस',
    needAssistance: 'क्या आपको आपातकालीन सहायता चाहिए?',
    selectIssue: 'समस्या का चयन करें...',
    aiAssistant: 'एआई सहायता केंद्र',
    liveChat: 'सपोर्ट चैट'
  },
  gu: {
    dashboard: 'ડેશબોર્ડ',
    bookings: 'મારી બુકિંગ',
    vehicles: 'મારી વાહનો',
    earnings: 'કુલ કમાણી',
    incomingRequests: 'આવતા વિનંતીઓ',
    profile: 'પ્રોફાઇલ વિગતો',
    logout: 'લૉગઆઉટ',
    welcome: 'FixMyRide માં તમારું સ્વાગત છે',
    emergencySos: 'કટોકટી એસઓએસ',
    needAssistance: 'શું તમને કટોકટી સહાયની જરૂર છે?',
    selectIssue: 'મુશ્કેલી પસંદ કરો...',
    aiAssistant: 'એઆઈ સહાયક',
    liveChat: 'લાઇવ સપોર્ટ'
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('fmr_lang') || 'en';
  });

  const changeLanguage = (newLang) => {
    setLang(newLang);
    localStorage.setItem('fmr_lang', newLang);
  };

  const t = (key) => {
    return translations[lang]?.[key] || translations['en']?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = () => useContext(LanguageContext);
