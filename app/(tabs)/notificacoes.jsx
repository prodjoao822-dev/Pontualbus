import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../../src/components/ui/Typography';
import { Card } from '../../src/components/ui/Card';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { useTheme } from '../../src/hooks/useTheme';
import { useTrajetos } from '../../src/hooks/useTrajetos';
import { useLinhas } from '../../src/hooks/useLinhas';
import { obterContadorAlertas } from '../../src/services/notificacoesService';

export default function NotificacoesScreen() {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const { trajetos } = useTrajetos();
  const { getLinhaById } = useLinhas();
  const [contadorAlertas, setContadorAlertas] = useState(0);

  const alertasAtivos = trajetos.filter((t) => t.alertaAtivo);

  useFocusEffect(
    React.useCallback(() => {
      obterContadorAlertas().then(setContadorAlertas);
    }, [])
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Typography variant="h2" weight="bold">Alertas</Typography>
        {contadorAlertas > 0 && (
          <View style={styles.contadorChip}>
            <Ionicons name="flame-outline" size={14} color={theme.colors.warning} />
            <Typography variant="caption" weight="semibold" color="textSecondary">
              {contadorAlertas} {contadorAlertas === 1 ? 'dia' : 'dias'} sem perder o ônibus
            </Typography>
          </View>
        )}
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
      gap: 6,
    },
    contadorChip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      alignSelf: 'flex-start',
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
