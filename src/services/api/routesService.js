/**
 * routesService.js
 *
 * Prototipo pós-MVP: mesma forma de dados de src/data/linhas.js (usada
 * por useLinhas.js), mas lida da rota `routes` da PB_API em vez do JSON
 * local. Não requer autenticação — leitura de linhas é pública.
 */
import { httpClient } from './httpClient';

export async function listarLinhas({ numero, destino } = {}) {
  const parametros = new URLSearchParams();
  if (numero) parametros.set('numero', numero);
  if (destino) parametros.set('destino', destino);

  const query = parametros.toString();
  return httpClient.get(`/routes${query ? `?${query}` : ''}`);
}

export async function obterLinha(id) {
  return httpClient.get(`/routes/${id}`);
}
