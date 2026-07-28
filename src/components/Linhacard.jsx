import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Typography } from './ui/Typography';
import { useTheme } from '../hooks/useTheme';

export default function LinhaCard({
  numero,
  nome,
  minutosParaChegar,
  jaPassou,
  proximoHorario,
  onPress
}) {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  function renderizarStatus() {
    if (jaPassou) {
      return (
        <Typography variant="body" weight="semibold" style={styles.proximo}>
          Já passou • Próximo: {proximoHorario}
        </Typography>
      );
    }
    return (
      <Typography variant="body" weight="semibold" style={styles.chegando}>
        Chega em {minutosParaChegar} min
      </Typography>
    );
  }

  const CardComponent = onPress ? TouchableOpacity : View;

  return (
    <CardComponent 
      style={styles.card} 
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.informacoes}>
        <Typography variant="h2" weight="bold" style={styles.numero}>
          {numero}
        </Typography>
        <Typography variant="body" color="textSecondary" style={styles.nome}>
          {nome}
        </Typography>
      </View>
      <View style={styles.status}>
        {renderizarStatus()}
      </View>
    </CardComponent>
  );
}

function getStyles(theme) {
  return StyleSheet.create({
    card: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.md,
      marginVertical: theme.spacing.sm,
      marginHorizontal: theme.spacing.md,
      ...theme.shadows.sm,
    },
    informacoes: {
      marginBottom: theme.spacing.sm,
    },
    numero: {
      color: theme.colors.text,
    },
    nome: {
      marginTop: 2,
    },
    status: {
      marginTop: 6,
    },
    chegando: {
      color: theme.colors.success,
    },
    proximo: {
      color: theme.colors.warning,
    },
  });
}