import { useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';

const CHAVE_HISTORICO = '@pontualbus:historico_buscas';

export function useHistorico() {
  const [historico, setHistorico] = useState([]);

  useFocusEffect(
    useCallback(() => {
      AsyncStorage.getItem(CHAVE_HISTORICO).then(valor => {
        setHistorico(valor ? JSON.parse(valor) : []);
      });
    }, [])
  );

  const adicionarBusca = useCallback(async (termo) => {
    if (!termo.trim()) return;
    
    const novoTermo = termo.trim();
    setHistorico(prev => {
      // Remove se já existe para colocar no topo
      const limpo = prev.filter(t => t.toLowerCase() !== novoTermo.toLowerCase());
      const novoHistorico = [novoTermo, ...limpo].slice(0, 5); // Mantém as últimas 5 buscas
      
      AsyncStorage.setItem(CHAVE_HISTORICO, JSON.stringify(novoHistorico)).catch(console.error);
      return novoHistorico;
    });
  }, []);

  const limparHistorico = useCallback(async () => {
    setHistorico([]);
    await AsyncStorage.removeItem(CHAVE_HISTORICO);
  }, []);

  return { historico, adicionarBusca, limparHistorico };
}
