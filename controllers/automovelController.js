const Automovel = require('../models/Automovel');

exports.listar = async (req, res) => {
  const automoveis = await Automovel.find().sort({ createdAt: -1 });
  res.render('automoveis/index', { automoveis });
};

exports.formNovo = (req, res) => {
  res.render('automoveis/form', { automovel: null });
};

exports.criar = async (req, res) => {
  try {
    await Automovel.create(req.body);
    req.session.sucesso = 'Automóvel cadastrado com sucesso!';
    res.redirect('/automoveis');
  } catch (err) {
    req.session.erro = err.message;
    res.redirect('/automoveis/novo');
  }
};

exports.formEditar = async (req, res) => {
  const automovel = await Automovel.findById(req.params.id);
  res.render('automoveis/form', { automovel });
};

exports.atualizar = async (req, res) => {
  try {
    await Automovel.findByIdAndUpdate(req.params.id, req.body, { runValidators: true });
    req.session.sucesso = 'Automóvel atualizado!';
    res.redirect('/automoveis');
  } catch (err) {
    req.session.erro = err.message;
    res.redirect(`/automoveis/${req.params.id}/editar`);
  }
};

exports.excluir = async (req, res) => {
  await Automovel.findByIdAndDelete(req.params.id);
  req.session.sucesso = 'Automóvel excluído.';
  res.redirect('/automoveis');
};