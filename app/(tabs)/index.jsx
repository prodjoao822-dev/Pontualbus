import React from 'react';
import { View, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/hooks/useTheme';
import { Typography } from '../../src/components/ui/Typography';
import { Card } from '../../src/components/ui/Card';
import { useFavoritos } from '../../src/hooks/useFavoritos';
import { useLinhas } from '../../src/hooks/useLinhas';
import { VerificarHorario } from '../../src/components/VerificarHorario';

export default function MeuDiaScreen() {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const router = useRouter();
  const { favoritos } = useFavoritos();
  const { getLinhaById } = useLinhas();

  const linhasFavoritas = favoritos.map(f => getLinhaById(f.id)).filter(Boolean);

  // Um lembrete ou horário habitual fictício para ilustrar a funcionalidade
  const lembretePadrao = {
    titulo: "Saída para o Trabalho",
    hora: "07:30",
    linhas: linhasFavoritas.slice(0, 2)
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Typography variant="h1" weight="bold" color="primary">
            Bom dia!
          </Typography>
          <Typography variant="body" color="textSecondary">
            Aqui está o resumo do seu dia.
          </Typography>
        </View>

        <Card style={styles.lembreteCard}>
          <View style={styles.lembreteHeader}>
            <Ionicons name="alarm-outline" size={24} color={theme.colors.warning} />
            <Typography variant="h4" weight="bold">
              {lembretePadrao.titulo}
            </Typography>
          </View>
          <Typography variant="h2" weight="bold" color="primary" style={styles.horaSaida}>
            {lembretePadrao.hora}
          </Typography>
          <Typography variant="caption" color="textSecondary">
            Horário habitual de saída configurado
          </Typography>
        </Card>

        <View style={styles.section}>
          <Typography variant="h4" weight="bold" style={styles.sectionTitle}>
            Próximos Ônibus (Favoritos)
          </Typography>
          
          {linhasFavoritas.length === 0 ? (
            <Typography variant="body" color="textSecondary" style={styles.emptyText}>
              Adicione linhas aos favoritos para acompanhá-las aqui.
            </Typography>
          ) : (
            linhasFavoritas.map(linha => (
              <View key={linha.id} style={styles.linhaItem}>
                <View style={styles.linhaHeader}>
                  <View style={styles.linhaBadge}>
                    <Typography variant="caption" weight="bold" color="surface">
                      {linha.numero}
                    </Typography>
                  </View>
                  <Typography variant="body" weight="semibold">
                    {linha.nome}
                  </Typography>
                </View>
                <VerificarHorario numeroLinha={linha.numero} />
              </View>
            ))
          )}
        </View>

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
    container: {
      padding: theme.spacing.lg,
      paddingBottom: theme.spacing.xxl,
    },
    header: {
      marginBottom: theme.spacing.xl,
    },
    lembreteCard: {
      padding: theme.spacing.lg,
      marginBottom: theme.spacing.xl,
      backgroundColor: theme.colors.warningLight,
      borderColor: theme.colors.warning,
      borderWidth: 1,
    },
    lembreteHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      marginBottom: theme.spacing.sm,
    },
    horaSaida: {
      marginBottom: theme.spacing.xs,
    },
    section: {
      marginBottom: theme.spacing.xl,
    },
    sectionTitle: {
      marginBottom: theme.spacing.md,
    },
    emptyText: {
      fontStyle: 'italic',
    },
    linhaItem: {
      marginBottom: theme.spacing.md,
      backgroundColor: theme.colors.surface,
      padding: theme.spacing.md,
      borderRadius: theme.borderRadius.md,
      ...theme.shadows.sm,
    },
    linhaHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      marginBottom: theme.spacing.sm,
    },
    linhaBadge: {
      backgroundColor: theme.colors.primary,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: theme.borderRadius.sm,
    },
  });
}
