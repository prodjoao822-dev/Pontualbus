const { supabase } = require('../config/supabaseClient');

/**
 * Autenticação simplificada (sem JWT): o cliente guarda o id do usuário
 * retornado por POST /account/login e o reenvia no header x-user-id em
 * toda rota protegida. Este middleware só confere que o id existe.
 */
async function simpleAuth(req, res, next) {
  const usuarioId = req.header('x-user-id');

  if (!usuarioId) {
    return res.status(401).json({ erro: 'Header x-user-id é obrigatório.' });
  }

  const { data: usuario, error } = await supabase
    .from('users')
    .select('id, nome, email, telefone, criado_em, atualizado_em')
    .eq('id', usuarioId)
    .maybeSingle();

  if (error) return next(error);
  if (!usuario) return res.status(401).json({ erro: 'Usuário não encontrado.' });

  req.usuario = usuario;
  next();
}

module.exports = { simpleAuth };
