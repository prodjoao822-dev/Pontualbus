import React, { createContext, useContext, useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { Appearance } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getTheme } from '../styles/theme';

const CHAVE = '@pontualbus:tema';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  // Padrão: segue o esquema de cores do sistema até o usuário escolher
  // manualmente um tema (então a escolha manual, salva no AsyncStorage,
  // passa a ter prioridade e o app para de seguir o sistema).
  const [mode, setMode] = useState(() => (Appearance.getColorScheme() === 'dark' ? 'dark' : 'light'));
  const escolhaManual = useRef(false);

  useEffect(() => {
    AsyncStorage.getItem(CHAVE).then((valor) => {
      if (valor === 'dark' || valor === 'light') {
        escolhaManual.current = true;
        setMode(valor);
      }
    });
  }, []);

  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      if (escolhaManual.current) return;
      setMode(colorScheme === 'dark' ? 'dark' : 'light');
    });
    return () => subscription.remove();
  }, []);

  const toggleTheme = useCallback(() => {
    escolhaManual.current = true;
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
