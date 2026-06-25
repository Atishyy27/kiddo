import React, { useEffect } from 'react';
import { ThemeContext, Theme, defaultTheme } from './ThemeContext';

interface ThemeProviderProps {
  theme?: Theme;
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ theme = defaultTheme, children }) => {
  useEffect(() => {
    console.group("Theme");
    console.table(theme);
    console.groupEnd();
  }, [theme]);

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};
