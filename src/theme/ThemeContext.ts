import { createContext, useContext } from 'react';

export interface Theme {
  primary: string;
  secondary: string;
  background: string;
  text: string;
}

export const defaultTheme: Theme = {
  primary: '#007AFF',
  secondary: '#5856D6',
  background: '#FFFFFF',
  text: '#000000',
};

export const ThemeContext = createContext<Theme>(defaultTheme);

export const useTheme = () => useContext(ThemeContext);
