import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../hooks/useTheme';
import { useAuth } from '../context/AuthContext';
import { Header } from './ui/Header';
import { EmptyState } from './ui/EmptyState';

/**
 * Bloqueia telas que exigem conta (amigos, encontros). O resto do app
 * (linhas, mapa, favoritos, alertas) não passa por aqui — login continua
 * opcional para tudo que não seja círculo social.
 */
export function AuthGate({ titulo, descricao, children }) {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const router = useRouter();
  const { estaLogado, carregando } = useAuth();

  if (carregando) return null;

  if (!estaLogado) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Header showBack title={titulo} border={false} />
        <EmptyState
          icon="lock-closed-outline"
          title="Faça login para continuar"
          description={descricao}
          actionTitle="Fazer login"
          onAction={() => router.push('/login')}
        />
      </SafeAreaView>
    );
  }

  return children;
}

function getStyles(theme) {
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
  });
}
