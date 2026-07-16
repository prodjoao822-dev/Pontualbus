import { useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import { criarAmigoSimulado } from '../services/amigosService';

const CHAVE = '@pontualbus:amigos';

/**
 * Hook do círculo social local (protótipo — ver amigosService.js).
 * Cada amigo: { id, nome, corAvatar, coordenadaSimulada, distanciaKm }
 */
export function useAmigos() {
  const [amigos, setAmigos] = useState([]);

  useFocusEffect(
    useCallback(() => {
      AsyncStorage.getItem(CHAVE).then((valor) => {
        setAmigos(valor ? JSON.parse(valor) : []);
      });
    }, [])
  );

  const salvar = useCallback(async (novaLista) => {
    setAmigos(novaLista);
    await AsyncStorage.setItem(CHAVE, JSON.stringify(novaLista));
  }, []);

  const adicionarAmigo = useCallback(
    async (nome, origem) => {
      const novoAmigo = criarAmigoSimulado(nome, origem);
      await salvar([...amigos, novoAmigo]);
      return novoAmigo;
    },
    [amigos, salvar]
  );

  const removerAmigo = useCallback(
    (id) => salvar(amigos.filter((a) => a.id !== id)),
    [amigos, salvar]
  );

  return { amigos, adicionarAmigo, removerAmigo };
}
