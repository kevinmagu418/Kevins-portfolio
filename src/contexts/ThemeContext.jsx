'use client';

import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext({
  theme: 'dark',
  toggleTheme: () => {},
});

// Runs in <head> before first paint so the correct theme class is on <html>
// without blanking the page or flashing the wrong colours.
export const themeInitScript = `(function(){try{var t=localStorage.getItem('theme')==='light'?'light':'dark';var c=document.documentElement.classList;c.remove('light','dark');c.add(t);}catch(e){document.documentElement.classList.add('dark');}})();`;

export const ThemeProvider = ({ children }) => {
  // Server and first client render both use 'dark'; the real value is synced
  // from the class set by themeInitScript right after mount. Theme-dependent
  // visuals use CSS `dark:` variants, so this never causes a visible flash.
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    setTheme(document.documentElement.classList.contains('light') ? 'light' : 'dark');
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    const cl = document.documentElement.classList;
    cl.remove('light', 'dark');
    cl.add(next);
    try {
      localStorage.setItem('theme', next);
    } catch {}
    setTheme(next);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
