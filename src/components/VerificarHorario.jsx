import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import linhas from '../data/linhas.json';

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
      return <Text style={styles.passou}>Já passou • {proximoHorario}</Text>;
    }
    if (status === 'chegando') {
      return <Text style={styles.chegando}>Chegando em {minutosParaChegar} min!</Text>;
    }
    return <Text style={styles.aCaminho}>Chega em {minutosParaChegar} min • {proximoHorario}</Text>;
  }

  return (
    <View style={styles.card}>
      <TouchableOpacity
        style={styles.atualizarBtn}
        onPress={() => setDados(calcularProximo(numeroLinha))}
      >
        <Text style={styles.atualizarTxt}>↻</Text>
      </TouchableOpacity>
      {renderStatus()}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginVertical: 6,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  passou: {
    color: '#EA580C',
    fontWeight: '600',
    fontSize: 14,
  },
  chegando: {
    color: '#16A34A',
    fontWeight: '700',
    fontSize: 14,
  },
  aCaminho: {
    color: '#2563EB',
    fontWeight: '600',
    fontSize: 14,
  },
  atualizarBtn: {
    backgroundColor: '#E2E8F0',
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  atualizarTxt: {
    fontSize: 16,
    color: '#475569',
  },
});