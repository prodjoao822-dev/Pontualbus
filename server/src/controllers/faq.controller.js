const { supabase } = require('../config/supabaseClient');

async function listar(req, res, next) {
  const { data, error } = await supabase
    .from('faq')
    .select('*')
    .eq('usuario_id', req.usuario.id)
    .order('criado_em', { ascending: false });

  if (error) return next(error);
  res.json(data);
}

async function criar(req, res, next) {
  const { categoria, linha_id, descricao } = req.body;

  if (!categoria || !descricao) {
    return res.status(400).json({ erro: 'categoria e descricao são obrigatórios.' });
  }

  const { data, error } = await supabase
    .from('faq')
    .insert({ usuario_id: req.usuario.id, categoria, linha_id: linha_id || null, descricao })
    .select()
    .single();

  if (error) return next(error);
  res.status(201).json(data);
}

async function obter(req, res, next) {
  const { data, error } = await supabase
    .from('faq')
    .select('*')
    .eq('id', req.params.id)
    .eq('usuario_id', req.usuario.id)
    .maybeSingle();

  if (error) return next(error);
  if (!data) return res.status(404).json({ erro: 'Reclamação não encontrada.' });
  res.json(data);
}

// Atualiza status (suporte). Sem papéis de usuário no protótipo, então
// qualquer usuário autenticado dono do registro pode mudar o status.
async function atualizarStatus(req, res, next) {
  const { status } = req.body;
  const validos = ['aberto', 'em_andamento', 'resolvido'];

  if (!validos.includes(status)) {
    return res.status(400).json({ erro: `status deve ser um de: ${validos.join(', ')}` });
  }

  const { data, error } = await supabase
    .from('faq')
    .update({ status })
    .eq('id', req.params.id)
    .eq('usuario_id', req.usuario.id)
    .select()
    .maybeSingle();

  if (error) return next(error);
  if (!data) return res.status(404).json({ erro: 'Reclamação não encontrada.' });
  res.json(data);
}

module.exports = { listar, criar, obter, atualizarStatus };
