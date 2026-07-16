import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getTheme } from '../styles/theme';

const CHAVE = '@pontualbus:tema';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState('light');

  useEffect(() => {
    AsyncStorage.getItem(CHAVE).then((valor) => {
      if (valor === 'dark' || valor === 'light') setMode(valor);
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setMode((atual) => {
      const novo = atual === 'dark' ? 'light' : 'dark';
      AsyncStorage.setItem(CHAVE, novo).catch(() => {});
      return novo;
    });
  }, []);

  const value = useMemo(() => ({
    mode,
    theme: getTheme(mode),
    toggleTheme,
  }), [mode, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme deve ser usado dentro de um ThemeProvider');
  }
  return context;
}
