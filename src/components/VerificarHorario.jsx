import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import linhas from '../data/linhas.json';
import { useTheme } from '../hooks/useTheme';
import { Typography } from './ui/Typography';
import { Ionicons } from '@expo/vector-icons';

/**
 * Recebe o número de uma linha e calcula em tempo real
 * quantos minutos faltam para a saída.
 * Retorna: { minutosParaChegar, jaPassou, proximoHorario, status }
 */
export function calcularProximo(numeroLinha) {
  const agora = new Date();
  const linha = linhas.find(l => l.numero === numeroLinha);

  if (!linha || !linha.horario_saida) {
    return { minutosParaChegar: null, jaPassou: false, proximoHorario: '--:--', status: 'sem dados' };
  }

  const [h, m] = linha.horario_saida.split(':').map(Number);
  const horario = new Date(agora);
  horario.setHours(h, m, 0, 0);

  const diffMin = Math.round((horario - agora) / 60000);
  const passou = diffMin < 0;

  let status;
  if (passou) {
    status = 'passou';
  } else if (diffMin <= 5) {
    status = 'chegando';
  } else {
    status = 'a caminho';
  }

  return {
    minutosParaChegar: Math.abs(diffMin),
    jaPassou: passou,
    proximoHorario: horario.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    status,
  };
}

/**
 * Componente que exibe o status de UMA linha em tempo real.
 * Pode ser usado diretamente na tela de favoritos.
 */
export function VerificarHorario({ numeroLinha }) {
  const [dados, setDados] = useState(calcularProximo(numeroLinha));
  const { theme } = useTheme();
  const styles = getStyles(theme);

  // Atualiza a cada 30 segundos automaticamente
  useEffect(() => {
    const intervalo = setInterval(() => {
      setDados(calcularProximo(numeroLinha));
    }, 30000);
    return () => clearInterval(intervalo); // limpa ao desmontar
  }, [numeroLinha]);

  const { minutosParaChegar, jaPassou, proximoHorario, status } = dados;

  function renderStatus() {
    if (jaPassou) {
      return <Typography variant="body" weight="semibold" style={styles.passou}>Já passou • {proximoHorario}</Typography>;
    }
    if (status === 'chegando') {
      return <Typography variant="body" weight="bold" style={styles.chegando}>Chegando em {minutosParaChegar} min!</Typography>;
    }
    return <Typography variant="body" weight="semibold" style={styles.aCaminho}>Chega em {minutosParaChegar} min • {proximoHorario}</Typography>;
  }

  return (
    <View style={styles.card}>
      <TouchableOpacity
        style={styles.atualizarBtn}
        onPress={() => setDados(calcularProximo(numeroLinha))}
        activeOpacity={0.7}
      >
        <Ionicons name="refresh" size={16} color={theme.colors.textSecondary} />
      </TouchableOpacity>
      {renderStatus()}
    </View>
  );
}

function getStyles(theme) {
  return StyleSheet.create({
    card: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.sm,
      marginVertical: theme.spacing.xs,
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      ...theme.shadows.sm,
    },
    passou: {
      color: theme.colors.warning,
    },
    chegando: {
      color: theme.colors.success,
    },
    aCaminho: {
      color: theme.colors.primary,
    },
    atualizarBtn: {
      backgroundColor: theme.colors.divider,
      borderRadius: theme.borderRadius.full,
      padding: theme.spacing.xs,
    },
  });
}