const bcrypt = require('bcryptjs');
const { supabase } = require('../config/supabaseClient');

const CAMPOS_PUBLICOS = 'id, nome, email, telefone, criado_em, atualizado_em';

async function cadastro(req, res, next) {
  const { nome, email, senha, telefone } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({ erro: 'nome, email e senha são obrigatórios.' });
  }

  const senha_hash = await bcrypt.hash(senha, 10);

  const { data, error } = await supabase
    .from('users')
    .insert({ nome, email, senha_hash, telefone })
    .select(CAMPOS_PUBLICOS)
    .single();

  if (error) return next(error);
  res.status(201).json(data);
}

// Autenticação simplificada (sem JWT, conforme escopo do trabalho):
// devolve o próprio usuário, que o app guarda localmente e reenvia no
// header x-user-id nas próximas chamadas (ver middleware simpleAuth).
async function login(req, res, next) {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ erro: 'email e senha são obrigatórios.' });
  }

  const { data: usuario, error } = await supabase
    .from('users')
    .select('id, nome, email, telefone, senha_hash, criado_em, atualizado_em')
    .eq('email', email)
    .maybeSingle();

  if (error) return next(error);
  if (!usuario) return res.status(401).json({ erro: 'Credenciais inválidas.' });

  const senhaValida = await bcrypt.compare(senha, usuario.senha_hash);
  if (!senhaValida) return res.status(401).json({ erro: 'Credenciais inválidas.' });

  delete usuario.senha_hash;
  res.json(usuario);
}

async function me(req, res) {
  res.json(req.usuario);
}

async function atualizarMe(req, res, next) {
  const { nome, telefone } = req.body;

  const { data, error } = await supabase
    .from('users')
    .update({ nome, telefone })
    .eq('id', req.usuario.id)
    .select(CAMPOS_PUBLICOS)
    .single();

  if (error) return next(error);
  res.json(data);
}

module.exports = { cadastro, login, me, atualizarMe };
