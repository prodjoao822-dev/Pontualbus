import { useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';

const CHAVE = '@pontualbus:favoritos';

/**
 * Hook centralizado de favoritos.
 * Lê e salva os IDs das linhas favoritas no AsyncStorage.
 * Recarrega automaticamente sempre que a tela que usa o hook ganhar foco.
 *
 * Retorna:
 *   - favoritos: string[] — array de IDs das linhas favoritas
 *   - ehFavorito(id): boolean — verifica se uma linha é favorita
 *   - alternarFavorito(id): void — adiciona ou remove dos favoritos
 */
export function useFavoritos() {
  const [favoritos, setFavoritos] = useState([]);

  // Recarrega do AsyncStorage toda vez que a tela ganhar foco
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
    (id) => favoritos.includes(id),
    [favoritos]
  );

  const alternarFavorito = useCallback(
    (id) => {
      const existe = favoritos.includes(id);
      const novaLista = existe
        ? favoritos.filter(f => f !== id)
        : [...favoritos, id];
      salvar(novaLista);
    },
    [favoritos, salvar]
  );

  const limparFavoritos = useCallback(() => salvar([]), [salvar]);

  return { favoritos, ehFavorito, alternarFavorito, limparFavoritos };
}
