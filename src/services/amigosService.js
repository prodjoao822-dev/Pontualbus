/**
 * amigosService.js
 *
 * Protótipo local do círculo social "Amigos". Não há backend nem conta de
 * usuário no MVP (ver ARQUITETURA.md), então não existe sincronização real
 * de localização entre aparelhos: ao adicionar um amigo, geramos uma
 * coordenada aleatória próxima da localização atual do usuário só para
 * alimentar a demonstração (mapa, distância, trajeto de grupo). A interface
 * deixa isso explícito para o usuário.
 *
 * Uma evolução futura trocaria só este arquivo por chamadas a um backend
 * real (contas, presença, convites), sem mexer nas telas ou nos hooks.
 */

const CORES_AVATAR = ['#2563EB', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6'];

const RAIO_TERRA_KM = 6371;

function paraRadianos(graus) {
  return (graus * Math.PI) / 180;
}

export function calcularDistanciaKm(a, b) {
  const dLat = paraRadianos(b.latitude - a.latitude);
  const dLon = paraRadianos(b.longitude - a.longitude);
  const lat1 = paraRadianos(a.latitude);
  const lat2 = paraRadianos(b.latitude);

  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  const distancia = 2 * RAIO_TERRA_KM * Math.asin(Math.sqrt(h));
  return Math.round(distancia * 10) / 10;
}

// Gera um ponto aleatório entre ~0.3km e ~3km de distância da origem.
function gerarCoordenadaSimulada(origem) {
  const distanciaKm = 0.3 + Math.random() * 2.7;
  const angulo = Math.random() * 2 * Math.PI;

  const deltaLat = (distanciaKm / RAIO_TERRA_KM) * (180 / Math.PI) * Math.cos(angulo);
  const deltaLon =
    ((distanciaKm / RAIO_TERRA_KM) * (180 / Math.PI) * Math.sin(angulo)) /
    Math.cos(paraRadianos(origem.latitude));

  return {
    latitude: origem.latitude + deltaLat,
    longitude: origem.longitude + deltaLon,
  };
}

export function criarAmigoSimulado(nome, origem) {
  const coordenadaSimulada = gerarCoordenadaSimulada(origem);
  return {
    id: String(Date.now()) + Math.random().toString(36).slice(2, 6),
    nome: nome.trim(),
    corAvatar: CORES_AVATAR[Math.floor(Math.random() * CORES_AVATAR.length)],
    coordenadaSimulada,
    distanciaKm: calcularDistanciaKm(origem, coordenadaSimulada),
  };
}
