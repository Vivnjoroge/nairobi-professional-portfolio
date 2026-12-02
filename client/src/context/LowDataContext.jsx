import { createContext, useContext, useEffect, useState } from 'react';
const LowDataContext = createContext();
export function LowDataProvider({ children }) {
  const [enabled, setEnabled] = useState(
    () =>
      localStorage.getItem('nuru-low-data') === true.toString() ||
      navigator.connection?.saveData ||
      ['slow-2g', '2g'].includes(navigator.connection?.effectiveType),
  );
  useEffect(() => {
    localStorage.setItem('nuru-low-data', enabled);
    document.documentElement.classList.toggle('low-data', enabled);
  }, [enabled]);
  return (
    <LowDataContext.Provider value={{ enabled, setEnabled }}>{children}</LowDataContext.Provider>
  );
}
export const useLowData = () => useContext(LowDataContext);
