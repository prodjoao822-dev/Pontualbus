/**
 * mapaService.js
 *
 * Camada de serviço para geocoding e rotas usando APIs públicas
 * gratuitas e sem necessidade de cadastro/API key:
 *
 * - Nominatim (OpenStreetMap): geocoding e geocoding reverso
 *   https://nominatim.org/release-docs/latest/api/Overview/
 * - OSRM (Open Source Routing Machine): cálculo de rotas
 *   http://project-osrm.org/docs/v5.24.0/api/
 *
 * Ambas expõem servidores públicos de demonstração, por isso têm
 * limite de uso (Nominatim: ~1 req/s). Suficiente para o MVP;
 * em produção com tráfego alto, o ideal é hospedar uma instância própria.
 */

const NOMINATIM_URL = 'https://nominatim.openstreetmap.org';
const OSRM_URL = 'https://router.project-osrm.org';

// Nominatim pede para identificar a aplicação nas requisições
const HEADERS = { 'User-Agent': 'PontualBus/1.0' };

// ─── Geocoding (OpenStreetMap / Nominatim) ────────────────────────────────────

/**
 * Converte um endereço em coordenadas { longitude, latitude }.
 * Exemplo: buscarCoordenadas('Terminal Laranjeiras, Serra, ES')
 */
export async function buscarCoordenadas(endereco) {
  const query = encodeURIComponent(endereco);
  const url = `${NOMINATIM_URL}/search?format=jsonv2&q=${query}&countrycodes=br&accept-language=pt-BR&limit=1`;

  const resposta = await fetch(url, { headers: HEADERS });
  if (!resposta.ok) throw new Error(`Geocoding falhou: ${resposta.status}`);

  const dados = await resposta.json();
  const resultado = dados?.[0];
  if (!resultado) return null;

  return {
    longitude: parseFloat(resultado.lon),
    latitude: parseFloat(resultado.lat),
    nomeCompleto: resultado.display_name,
  };
}

/**
 * Converte coordenadas em nome de endereço (geocoding reverso).
 * Exemplo: buscarEndereco(-40.3042, -20.1333)
 */
export async function buscarEndereco(longitude, latitude) {
  const url = `${NOMINATIM_URL}/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&accept-language=pt-BR`;

  const resposta = await fetch(url, { headers: HEADERS });
  if (!resposta.ok) throw new Error(`Geocoding reverso falhou: ${resposta.status}`);

  const dados = await resposta.json();
  return dados.display_name ?? 'Endereço não encontrado';
}

// ─── Rotas (OSRM) ──────────────────────────────────────────────────────────────

/**
 * Retorna a rota entre dois pontos.
 * @param {{longitude:number, latitude:number}} origem
 * @param {{longitude:number, latitude:number}} destino
 * @returns {{duracaoMin:number, distanciaKm:string, coordenadas:{latitude:number, longitude:number}[]}}
 */
export async function buscarRota(origem, destino) {
  const coords = `${origem.longitude},${origem.latitude};${destino.longitude},${destino.latitude}`;
  const url = `${OSRM_URL}/route/v1/driving/${coords}?overview=full&geometries=geojson`;

  const resposta = await fetch(url);
  if (!resposta.ok) throw new Error(`Rota falhou: ${resposta.status}`);

  const dados = await resposta.json();
  const rota = dados.routes?.[0];
  if (!rota) return null;

  return {
    duracaoMin: Math.round(rota.duration / 60),
    distanciaKm: (rota.distance / 1000).toFixed(1),
    coordenadas: rota.geometry.coordinates.map(([lon, lat]) => ({
      latitude: lat,
      longitude: lon,
    })),
  };
}

// ─── Terminais da Grande Vitória ──────────────────────────────────────────────

export const TERMINAIS = {
  LARANJEIRAS: { longitude: -40.3042, latitude: -20.1333, nome: 'Terminal Laranjeiras' },
  CARAPINA: { longitude: -40.2485, latitude: -20.1597, nome: 'Terminal Carapina' },
  JACARAIPE: { longitude: -40.1400, latitude: -20.0750, nome: 'Terminal Jacaraípe' },
  NOVA_ALMEIDA: { longitude: -40.0960, latitude: -20.0580, nome: 'Nova Almeida' },
  PORTO_DOURADO: { longitude: -40.1050, latitude: -20.0620, nome: 'Porto Dourado' },
};
