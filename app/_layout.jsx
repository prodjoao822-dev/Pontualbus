import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { ThemeProvider } from '../src/context/ThemeContext';
import { AuthProvider } from '../src/context/AuthContext';
import { escutarAlertasDisparados } from '../src/services/notificacoesService';

export default function RootLayout() {
  // Contador "dias sem perder o ônibus": opcional e não crítico — se a
  // escuta falhar ao iniciar, escutarAlertasDisparados já degrada
  // sozinha (retorna null) sem afetar o resto do app.
  useEffect(() => {
    const subscription = escutarAlertasDisparados();
    return () => subscription?.remove?.();
  }, []);

  return (
    <ThemeProvider>
      <AuthProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </AuthProvider>
    </ThemeProvider>
  );
}
