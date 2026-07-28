import { useState, useEffect } from 'react';
import * as Location from 'expo-location';
import paradasData from '../data/paradas.json';
import { calcularDistancia } from '../utils/distancia';

export function useLinhaProxima(favoritos, getLinhaById) {
  const [linhaProxima, setLinhaProxima] = useState(null);

  useEffect(() => {
    if (!favoritos || favoritos.length === 0) {
      setLinhaProxima(null);
      return;
    }

    let cancelado = false;

    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') return;

        const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });

        let maisProxima = null;
        const favIds = favoritos.map(f => f.id);
        
        for (const parada of paradasData) {
          const idsFavoritosNaParada = parada.linhas.filter((id) => favIds.includes(id));
          if (idsFavoritosNaParada.length === 0) continue;

          const distanciaKm = calcularDistancia(
            pos.coords.latitude,
            pos.coords.longitude,
            parada.lat,
            parada.lng
          );

          for (const linhaId of idsFavoritosNaParada) {
            const linha = getLinhaById(linhaId);
            if (linha && (!maisProxima || distanciaKm < maisProxima.distanciaKm)) {
              maisProxima = { linha, parada, distanciaKm };
            }
          }
        }

        if (!cancelado) setLinhaProxima(maisProxima);
      } catch {
        if (!cancelado) setLinhaProxima(null);
      }
    })();

    return () => { cancelado = true; };
  }, [favoritos, getLinhaById]);

  return { linhaProxima };
}
