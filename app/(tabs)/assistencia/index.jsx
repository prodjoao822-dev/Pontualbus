import React from 'react';
import { View, ScrollView, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../src/hooks/useTheme';
import { Typography } from '../../../src/components/ui/Typography';
import { Card } from '../../../src/components/ui/Card';

const OPCOES = [
  {
    rota: 'recarga',
    icon: 'card-outline',
    titulo: 'Recarga',
    subtitulo: 'Adicione créditos ao seu cartão',
    cor: 'primary',
  },
  {
    rota: 'pontos-recarga',
    icon: 'location-outline',
    titulo: 'Pontos de recarga',
    subtitulo: 'Onde recarregar perto de você',
    cor: 'warning',
  },
  {
    rota: 'wifi',
    icon: 'wifi-outline',
    titulo: 'Wi-Fi a bordo',
    subtitulo: 'Como conectar à internet gratuita',
    cor: 'success',
  },
  {
    rota: 'amigos',
    icon: 'people-outline',
    titulo: 'Amigos',
    subtitulo: 'Seu círculo social e amigos próximos',
    cor: 'primary',
  },
  {
    rota: 'encontros',
    icon: 'calendar-outline',
    titulo: 'Encontros',
    subtitulo: 'Combine um rolê e compartilhe o trajeto',
    cor: 'warning',
  },
  {
    rota: 'fale-conosco',
    icon: 'chatbubble-ellipses-outline',
    titulo: 'Fale conosco',
    subtitulo: 'Suporte, reclamações e emergência',
    cor: 'error',
  },
  {
    rota: 'configuracoes',
    icon: 'settings-outline',
    titulo: 'Configurações',
    subtitulo: 'Modo escuro, histórico e favoritos',
    cor: 'info',
  },
  {
    rota: 'sobre',
    icon: 'information-circle-outline',
    titulo: 'Sobre',
    subtitulo: 'Perguntas frequentes e versão do app',
    cor: 'primary',
  },
];

export default function AssistenciaScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = getStyles(theme);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Typography variant="h2" weight="bold">Assistência</Typography>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {OPCOES.map((opcao) => (
          <Card
            key={opcao.rota}
            style={styles.card}
            onPress={() => router.push(`/(tabs)/assistencia/${opcao.rota}`)}
          >
            <View style={[styles.iconContainer, { backgroundColor: theme.colors[`${opcao.cor}Light`] }]}>
              <Ionicons name={opcao.icon} size={24} color={theme.colors[opcao.cor]} />
            </View>
            <View style={styles.textContainer}>
              <Typography variant="body" weight="bold">{opcao.titulo}</Typography>
              <Typography variant="caption" color="textSecondary">{opcao.subtitulo}</Typography>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.textSecondary} />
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
    header: {
      paddingHorizontal: theme.spacing.md,
      paddingTop: theme.spacing.lg,
      paddingBottom: theme.spacing.md,
    },
    content: {
      paddingHorizontal: theme.spacing.md,
      paddingBottom: theme.spacing.xl,
      gap: theme.spacing.sm,
    },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.md,
    },
    iconContainer: {
      width: 48,
      height: 48,
      borderRadius: theme.borderRadius.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
    textContainer: {
      flex: 1,
      gap: 2,
    },
  });
}
