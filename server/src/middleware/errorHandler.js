function errorHandler(err, req, res, next) {
  console.error(err);

  if (err.code === '23505') {
    return res.status(409).json({ erro: 'Registro duplicado.' });
  }

  res.status(err.status || 500).json({ erro: err.message || 'Erro interno.' });
}

module.exports = { errorHandler };
