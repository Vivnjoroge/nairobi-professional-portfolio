import { createContext, useContext, useEffect, useState } from 'react';
import en from './en.json';
import sw from './sw.json';
const LanguageContext = createContext();
export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(
    () =>
      localStorage.getItem('nuru-language') || (navigator.language.startsWith('sw') ? 'sw' : 'en'),
  );
  useEffect(() => {
    localStorage.setItem('nuru-language', language);
    document.documentElement.lang = language;
  }, [language]);
  const t = (key) =>
    key.split('.').reduce((obj, k) => obj?.[k], language === 'sw' ? sw : en) || key;
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
export const useLanguage = () => useContext(LanguageContext);
