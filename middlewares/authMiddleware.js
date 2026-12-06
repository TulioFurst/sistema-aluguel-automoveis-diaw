exports.exigirLogin = (req, res, next) => {
  if (!req.session.usuario) {
    req.session.erro = 'Faça login para acessar o sistema.';
    return res.redirect('/login');
  }
  next();
};

exports.exigirAgente = (req, res, next) => {
  if (!req.session.usuario || req.session.usuario.perfil !== 'agente') {
    req.session.erro = 'Acesso restrito a Agentes autorizados.';
    return res.redirect('/dashboard');
  }
  next();
};