import React from 'react';
import { View, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../../src/components/ui/Typography';
import { Card } from '../../src/components/ui/Card';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { useTheme } from '../../src/hooks/useTheme';
import { useTrajetos } from '../../src/hooks/useTrajetos';
import { useLinhas } from '../../src/hooks/useLinhas';

export default function NotificacoesScreen() {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const { trajetos } = useTrajetos();
  const { getLinhaById } = useLinhas();

  const alertasAtivos = trajetos.filter((t) => t.alertaAtivo);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Typography variant="h2" weight="bold">Alertas</Typography>
      </View>

      {alertasAtivos.length === 0 ? (
        <EmptyState
          icon="notifications-outline"
          title="Nenhum alerta por aqui"
          description="Configure um trajeto frequente em Assistência → Configurações para ser avisado antes da saída do ônibus."
        />
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <Typography variant="caption" color="textSecondary" style={styles.subtexto}>
            Avisos calculados pela tabela de horários das linhas — não é rastreamento em tempo real.
          </Typography>
          {alertasAtivos.map((trajeto) => {
            const linha = getLinhaById(trajeto.linhaId);
            if (!linha) return null;
            return (
              <Card key={trajeto.id} style={styles.card}>
                <View style={[styles.iconContainer, { backgroundColor: theme.colors.primaryLight }]}>
                  <Ionicons name="notifications" size={20} color={theme.colors.primary} />
                </View>
                <View style={styles.textContainer}>
                  <Typography variant="body" weight="bold">{linha.numero} · {linha.nome}</Typography>
                  <Typography variant="caption" color="textSecondary">
                    Aviso {trajeto.minutosAntes} min antes da saída das {trajeto.horario}
                  </Typography>
                </View>
              </Card>
            );
          })}
        </ScrollView>
      )}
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
    },
    subtexto: {
      marginBottom: theme.spacing.md,
      lineHeight: 18,
    },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.md,
      marginBottom: theme.spacing.sm,
    },
    iconContainer: {
      width: 44,
      height: 44,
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
