import React from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Typography } from '../src/components/ui/Typography';
import { Button } from '../src/components/ui/Button';
import { useTheme } from '../src/hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';

export default function WelcomeScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = getStyles(theme);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.hero}>
        <View style={styles.iconContainer}>
          <Ionicons name="bus" size={64} color={theme.colors.primary} />
        </View>
        <Typography variant="h1" weight="bold" align="center" style={styles.appName}>
          PontualBus
        </Typography>
        <Typography variant="body" color="textSecondary" align="center" style={styles.tagline}>
          Seu ônibus na hora certa. Simples, rápido e organizado.
        </Typography>
      </View>

      <View style={styles.footer}>
        <Button
          title="Começar Agora"
          onPress={() => router.replace('/(tabs)/linhas')}
          size="lg"
          icon={<Ionicons name="arrow-forward" size={20} color={theme.colors.surface} />}
        />
        <Button
          title="Já tenho conta / Entrar"
          variant="ghost"
          onPress={() => router.push('/login')}
          style={styles.loginLink}
        />
      </View>
    </SafeAreaView>
  );
}

function getStyles(theme) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    hero: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: theme.spacing.xl,
      gap: theme.spacing.md,
    },
    iconContainer: {
      width: 120,
      height: 120,
      borderRadius: 60,
      backgroundColor: theme.colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: theme.spacing.lg,
    },
    appName: {
      letterSpacing: -0.5,
    },
    tagline: {
      maxWidth: 280,
      lineHeight: 24,
    },
    footer: {
      padding: theme.spacing.xl,
      paddingBottom: theme.spacing.xxl,
    },
    loginLink: {
      marginTop: theme.spacing.sm,
    },
  });
}
