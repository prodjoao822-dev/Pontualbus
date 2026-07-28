import { useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import * as Haptics from 'expo-haptics';

const CHAVE = '@pontualbus:favoritos_inteligentes';

/**
 * Hook centralizado de favoritos inteligentes.
 * Lê e salva no formato: { categoria: string, id: string }[]
 */
export function useFavoritos() {
  const [favoritos, setFavoritos] = useState([]);

  useFocusEffect(
    useCallback(() => {
      AsyncStorage.getItem(CHAVE).then(valor => {
        setFavoritos(valor ? JSON.parse(valor) : []);
      });
    }, [])
  );

  const salvar = useCallback(async (novaLista) => {
    setFavoritos(novaLista);
    await AsyncStorage.setItem(CHAVE, JSON.stringify(novaLista));
  }, []);

  const ehFavorito = useCallback(
    (id) => favoritos.some(f => f.id === id),
    [favoritos]
  );

  const obterCategoria = useCallback(
    (id) => {
      const fav = favoritos.find(f => f.id === id);
      return fav ? fav.categoria : null;
    },
    [favoritos]
  );

  const alternarFavorito = useCallback(
    (id, categoria = 'Geral') => {
      const existe = favoritos.some(f => f.id === id);
      let novaLista;
      if (existe) {
        novaLista = favoritos.filter(f => f.id !== id);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } else {
        novaLista = [...favoritos, { id, categoria }];
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      salvar(novaLista);
    },
    [favoritos, salvar]
  );

  const alterarCategoria = useCallback(
    (id, novaCategoria) => {
      const novaLista = favoritos.map(f => 
        f.id === id ? { ...f, categoria: novaCategoria } : f
      );
      salvar(novaLista);
    },
    [favoritos, salvar]
  );

  const limparFavoritos = useCallback(() => salvar([]), [salvar]);

  return { 
    favoritos, 
    ehFavorito, 
    obterCategoria,
    alternarFavorito, 
    alterarCategoria,
    limparFavoritos 
  };
}

