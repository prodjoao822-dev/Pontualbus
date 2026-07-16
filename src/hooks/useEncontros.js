import { useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';

const CHAVE = '@pontualbus:encontros';

/**
 * Hook de rolês/encontros locais entre amigos.
 * Cada encontro: { id, titulo, linhaId, terminalId, dataHora, participantesIds[] }
 */
export function useEncontros() {
  const [encontros, setEncontros] = useState([]);

  useFocusEffect(
    useCallback(() => {
      AsyncStorage.getItem(CHAVE).then((valor) => {
        setEncontros(valor ? JSON.parse(valor) : []);
      });
    }, [])
  );

  const salvar = useCallback(async (novaLista) => {
    setEncontros(novaLista);
    await AsyncStorage.setItem(CHAVE, JSON.stringify(novaLista));
  }, []);

  const adicionarEncontro = useCallback(
    async ({ titulo, linhaId, terminalId, dataHora, participantesIds }) => {
      const novoEncontro = {
        id: String(Date.now()),
        titulo: titulo.trim(),
        linhaId,
        terminalId,
        dataHora,
        participantesIds,
      };
      await salvar([...encontros, novoEncontro]);
      return novoEncontro;
    },
    [encontros, salvar]
  );

  const removerEncontro = useCallback(
    (id) => salvar(encontros.filter((e) => e.id !== id)),
    [encontros, salvar]
  );

  return { encontros, adicionarEncontro, removerEncontro };
}
