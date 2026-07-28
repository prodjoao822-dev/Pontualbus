/**
 * statusService.js
 *
 * Health-check simples da PB_API (GET / — ver server/src/app.js) para
 * indicadores de conectividade na UI. Usa timeout curto próprio (não
 * passa por httpClient) porque aqui um backend fora do ar é um
 * resultado esperado, não um erro a propagar.
 */
import { BASE_URL } from './httpClient';

const TIMEOUT_MS = 4000;

export async function verificarStatusBackend() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const resposta = await fetch(`${BASE_URL}/`, { signal: controller.signal });
    return resposta.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}
