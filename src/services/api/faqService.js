/**
 * faqService.js
 *
 * Prototipo pós-MVP: reclamações do usuário, persistidas na tabela `faq`
 * via rota `faq` da PB_API. Todas as chamadas exigem o usuário logado
 * (ver authService.js).
 */
import { httpClient } from './httpClient';

export async function listarReclamacoes() {
  return httpClient.get('/faq', { comAuth: true });
}

export async function criarReclamacao({ categoria, linha_id, descricao }) {
  return httpClient.post('/faq', { categoria, linha_id, descricao }, { comAuth: true });
}

export async function obterReclamacao(id) {
  return httpClient.get(`/faq/${id}`, { comAuth: true });
}

export async function atualizarStatusReclamacao(id, status) {
  return httpClient.put(`/faq/${id}/status`, { status }, { comAuth: true });
}
