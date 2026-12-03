import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext(null);
const THEME_KEY = 'nextgen_theme_preference';

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      const stored = localStorage.getItem(THEME_KEY);
      return ['light', 'dark', 'system'].includes(stored) ? stored : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      const effective = theme === 'system'
        ? (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
        : theme;
      root.setAttribute('data-theme', effective);
      root.setAttribute('data-theme-preference', theme);
    };
    apply();
    const media = window.matchMedia?.('(prefers-color-scheme: dark)');
    media?.addEventListener?.('change', apply);
    try { localStorage.setItem(THEME_KEY, theme); } catch {}
    return () => media?.removeEventListener?.('change', apply);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{
      theme,
      setTheme,
      toggleTheme: () => setTheme((p) => p === 'light' ? 'dark' : p === 'dark' ? 'system' : 'light'),
      isDark: theme === 'dark' || (theme === 'system' && window.matchMedia?.('(prefers-color-scheme: dark)').matches),
      isLight: theme === 'light' || (theme === 'system' && !window.matchMedia?.('(prefers-color-scheme: dark)').matches)
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}
