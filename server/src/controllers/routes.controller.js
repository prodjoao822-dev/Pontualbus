const { supabase } = require('../config/supabaseClient');

async function listar(req, res, next) {
  const { numero, destino } = req.query;

  let query = supabase.from('routes').select('*').order('numero');
  if (numero) query = query.ilike('numero', `%${numero}%`);
  if (destino) query = query.ilike('destino', `%${destino}%`);

  const { data, error } = await query;
  if (error) return next(error);
  res.json(data);
}

async function obter(req, res, next) {
  const { data, error } = await supabase
    .from('routes')
    .select('*')
    .eq('id', req.params.id)
    .maybeSingle();

  if (error) return next(error);
  if (!data) return res.status(404).json({ erro: 'Linha não encontrada.' });
  res.json(data);
}

async function criar(req, res, next) {
  const { numero, nome, destino, horario_saida, dias, horarios } = req.body;

  if (!numero || !nome) {
    return res.status(400).json({ erro: 'numero e nome são obrigatórios.' });
  }

  const { data, error } = await supabase
    .from('routes')
    .insert({ numero, nome, destino, horario_saida, dias, horarios })
    .select()
    .single();

  if (error) return next(error);
  res.status(201).json(data);
}

async function atualizar(req, res, next) {
  const { numero, nome, destino, horario_saida, dias, horarios } = req.body;

  const { data, error } = await supabase
    .from('routes')
    .update({ numero, nome, destino, horario_saida, dias, horarios })
    .eq('id', req.params.id)
    .select()
    .maybeSingle();

  if (error) return next(error);
  if (!data) return res.status(404).json({ erro: 'Linha não encontrada.' });
  res.json(data);
}

async function remover(req, res, next) {
  const { error, count } = await supabase
    .from('routes')
    .delete({ count: 'exact' })
    .eq('id', req.params.id);

  if (error) return next(error);
  if (!count) return res.status(404).json({ erro: 'Linha não encontrada.' });
  res.status(204).send();
}

module.exports = { listar, obter, criar, atualizar, remover };
