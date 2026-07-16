/**
 * authService.js
 *
 * Prototipo pós-MVP: substitui a ausência de conta de usuário do MVP
 * (ver amigosService.js) por chamadas reais à rota `account` da PB_API.
 * Sem JWT — o usuário retornado pelo login é guardado no AsyncStorage e
 * reenviado no header x-user-id pelo httpClient em toda rota protegida.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { httpClient, CHAVE_USUARIO } from './httpClient';

export async function cadastrar({ nome, email, senha, telefone }) {
  return httpClient.post('/account/cadastro', { nome, email, senha, telefone });
}

export async function login({ email, senha }) {
  const usuario = await httpClient.post('/account/login', { email, senha });
  await AsyncStorage.setItem(CHAVE_USUARIO, JSON.stringify(usuario));
  return usuario;
}

export async function logout() {
  await AsyncStorage.removeItem(CHAVE_USUARIO);
}

export async function usuarioLogado() {
  const usuarioSalvo = await AsyncStorage.getItem(CHAVE_USUARIO);
  return usuarioSalvo ? JSON.parse(usuarioSalvo) : null;
}

export async function meuPerfil() {
  return httpClient.get('/account/me', { comAuth: true });
}

export async function atualizarPerfil({ nome, telefone }) {
  const usuario = await httpClient.put('/account/me', { nome, telefone }, { comAuth: true });
  await AsyncStorage.setItem(CHAVE_USUARIO, JSON.stringify(usuario));
  return usuario;
}
