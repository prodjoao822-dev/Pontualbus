import React from 'react';
import { View, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../src/hooks/useTheme';
import { Header } from '../../../src/components/ui/Header';
import { Typography } from '../../../src/components/ui/Typography';
import { Card } from '../../../src/components/ui/Card';
import { Badge } from '../../../src/components/ui/Badge';

const PASSOS = [
  { icon: 'wifi-outline', titulo: 'Ative o Wi-Fi', descricao: 'Abra as configurações do seu celular e ative o Wi-Fi.' },
  { icon: 'bus-outline', titulo: 'Procure a rede do ônibus', descricao: 'Selecione a rede "PontualBus-Livre" na lista de redes disponíveis.' },
  { icon: 'globe-outline', titulo: 'Abra o navegador', descricao: 'Uma página de boas-vindas deve abrir automaticamente. Aceite os termos de uso.' },
  { icon: 'checkmark-circle-outline', titulo: 'Pronto!', descricao: 'Você já está conectado à internet gratuita durante o trajeto.' },
];

export default function WifiScreen() {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header showBack title="Wi-Fi a Bordo" border={false} />

      <ScrollView contentContainerStyle={styles.content}>
        <Badge variant="success" label="Disponível na maioria das linhas" style={styles.badge} />

        <Typography variant="body" color="textSecondary" style={styles.intro}>
          Diversas linhas do PontualBus oferecem internet Wi-Fi gratuita para os passageiros. Siga o passo a passo abaixo para se conectar.
        </Typography>

        {PASSOS.map((passo, index) => (
          <Card key={passo.titulo} style={styles.card}>
            <View style={styles.numeroContainer}>
              <Typography variant="body" weight="bold" style={{ color: theme.colors.surface }}>
                {index + 1}
              </Typography>
            </View>
            <Ionicons name={passo.icon} size={22} color={theme.colors.success} style={styles.icon} />
            <View style={styles.textContainer}>
              <Typography variant="body" weight="bold">{passo.titulo}</Typography>
              <Typography variant="caption" color="textSecondary">{passo.descricao}</Typography>
            </View>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function getStyles(theme) {
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      paddingHorizontal: theme.spacing.md,
      paddingTop: theme.spacing.sm,
      paddingBottom: theme.spacing.xl,
    },
    badge: {
      marginBottom: theme.spacing.md,
    },
    intro: {
      marginBottom: theme.spacing.lg,
    },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      marginBottom: theme.spacing.sm,
    },
    numeroContainer: {
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: theme.colors.success,
      alignItems: 'center',
      justifyContent: 'center',
    },
    icon: {
      marginHorizontal: theme.spacing.xs,
    },
    textContainer: {
      flex: 1,
      gap: 2,
    },
  });
}
