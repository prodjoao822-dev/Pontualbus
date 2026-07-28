/**
 * httpClient.js
 *
 * Cliente HTTP mínimo para a PB_API. Injeta automaticamente o header
 * x-user-id (autenticação simplificada, sem JWT — ver server/README.md)
 * a partir do usuário salvo no AsyncStorage por authService.js.
 */
import Constants from 'expo-constants';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const BASE_URL = Constants.expoConfig?.extra?.apiUrl ?? 'http://localhost:3333';
export const CHAVE_USUARIO = '@pontualbus:usuario';

async function request(caminho, { method = 'GET', body, comAuth = false } = {}) {
  const headers = { 'Content-Type': 'application/json' };

  if (comAuth) {
    const usuarioSalvo = await AsyncStorage.getItem(CHAVE_USUARIO);
    const usuario = usuarioSalvo ? JSON.parse(usuarioSalvo) : null;
    if (!usuario) throw new Error('Usuário não autenticado.');
    headers['x-user-id'] = usuario.id;
  }

  const resposta = await fetch(`${BASE_URL}${caminho}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const texto = await resposta.text();
  const dados = texto ? JSON.parse(texto) : null;

  if (!resposta.ok) {
    throw new Error(dados?.erro || `Erro ${resposta.status} ao chamar ${caminho}`);
  }

  return dados;
}

export const httpClient = {
  get: (caminho, opcoes) => request(caminho, { ...opcoes, method: 'GET' }),
  post: (caminho, body, opcoes) => request(caminho, { ...opcoes, method: 'POST', body }),
  put: (caminho, body, opcoes) => request(caminho, { ...opcoes, method: 'PUT', body }),
  delete: (caminho, opcoes) => request(caminho, { ...opcoes, method: 'DELETE' }),
};
