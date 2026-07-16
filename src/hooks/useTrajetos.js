import { useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import { agendarAlertasTrajeto, cancelarAlertasTrajeto } from '../services/notificacoesService';

const CHAVE = '@pontualbus:trajetos';

/**
 * Hook de trajetos frequentes (linha + horário habitual + alerta de saída).
 * Cada trajeto: { id, linhaId, horario, diasSemana[], alertaAtivo, minutosAntes, notificationIds[] }
 */
export function useTrajetos() {
  const [trajetos, setTrajetos] = useState([]);

  useFocusEffect(
    useCallback(() => {
      AsyncStorage.getItem(CHAVE).then((valor) => {
        setTrajetos(valor ? JSON.parse(valor) : []);
      });
    }, [])
  );

  const salvar = useCallback(async (novaLista) => {
    setTrajetos(novaLista);
    await AsyncStorage.setItem(CHAVE, JSON.stringify(novaLista));
  }, []);

  const adicionarTrajeto = useCallback(
    async ({ linha, horario, diasSemana, minutosAntes }) => {
      const notificationIds = await agendarAlertasTrajeto(
        { horario, diasSemana, minutosAntes },
        linha
      );

      const novoTrajeto = {
        id: String(Date.now()),
        linhaId: linha.id,
        horario,
        diasSemana,
        minutosAntes,
        alertaAtivo: notificationIds.length > 0,
        notificationIds,
      };

      await salvar([...trajetos, novoTrajeto]);
      return novoTrajeto;
    },
    [trajetos, salvar]
  );

  const alternarAlerta = useCallback(
    async (id, linha) => {
      const trajeto = trajetos.find((t) => t.id === id);
      if (!trajeto) return;

      if (trajeto.alertaAtivo) {
        await cancelarAlertasTrajeto(trajeto.notificationIds);
        await salvar(
          trajetos.map((t) => (t.id === id ? { ...t, alertaAtivo: false, notificationIds: [] } : t))
        );
      } else {
        const notificationIds = await agendarAlertasTrajeto(trajeto, linha);
        await salvar(
          trajetos.map((t) =>
            t.id === id ? { ...t, alertaAtivo: notificationIds.length > 0, notificationIds } : t
          )
        );
      }
    },
    [trajetos, salvar]
  );

  const removerTrajeto = useCallback(
    async (id) => {
      const trajeto = trajetos.find((t) => t.id === id);
      if (trajeto?.notificationIds?.length) {
        await cancelarAlertasTrajeto(trajeto.notificationIds);
      }
      await salvar(trajetos.filter((t) => t.id !== id));
    },
    [trajetos, salvar]
  );

  return { trajetos, adicionarTrajeto, alternarAlerta, removerTrajeto };
}
