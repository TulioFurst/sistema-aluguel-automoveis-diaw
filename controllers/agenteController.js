const Agente = require('../models/Agente');

exports.listar = async (req, res) => {
  const agentes = await Agente.find().sort({ createdAt: -1 });
  res.render('agentes/index', { agentes });
};

exports.formNovo = (req, res) => {
  res.render('agentes/form', { agente: null });
};

exports.criar = async (req, res) => {
  try {
    await Agente.create(req.body);
    req.session.sucesso = 'Agente cadastrado com sucesso!';
    res.redirect('/agentes');
  } catch (err) {
    req.session.erro = err.message;
    res.redirect('/agentes/novo');
  }
};