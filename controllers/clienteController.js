const Cliente = require('../models/Cliente');

function extrairVinculos(body) {
  const empresas = Array.isArray(body.entidadeEmpregadora)
    ? body.entidadeEmpregadora
    : body.entidadeEmpregadora ? [body.entidadeEmpregadora] : [];
  const rendimentos = Array.isArray(body.rendimento)
    ? body.rendimento
    : body.rendimento ? [body.rendimento] : [];

  const vinculos = [];
  for (let i = 0; i < empresas.length; i++) {
    if (empresas[i] && empresas[i].trim() !== '') {
      vinculos.push({
        entidadeEmpregadora: empresas[i].trim(),
        rendimento: Number(rendimentos[i]) || 0,
      });
    }
  }
  return vinculos.slice(0, 3); // Garante no máximo 3 vínculos (Regra 6)
}

exports.listar = async (req, res) => {
  const clientes = await Cliente.find().sort({ createdAt: -1 });
  res.render('clientes/index', { clientes });
};

exports.formNovo = (req, res) => {
  res.render('clientes/form', { cliente: null });
};

exports.criar = async (req, res) => {
  try {
    const vinculos = extrairVinculos(req.body);
    await Cliente.create({ ...req.body, vinculos });
    req.session.sucesso = 'Cliente cadastrado com sucesso!';
    res.redirect('/clientes');
  } catch (err) {
    req.session.erro = err.message;
    res.redirect('/clientes/novo');
  }
};

exports.formEditar = async (req, res) => {
  const cliente = await Cliente.findById(req.params.id);
  res.render('clientes/form', { cliente });
};

exports.atualizar = async (req, res) => {
  try {
    const vinculos = extrairVinculos(req.body);
    await Cliente.findByIdAndUpdate(req.params.id, { ...req.body, vinculos }, { runValidators: true });
    req.session.sucesso = 'Cliente atualizado!';
    res.redirect('/clientes');
  } catch (err) {
    req.session.erro = err.message;
    res.redirect(`/clientes/${req.params.id}/editar`);
  }
};

exports.excluir = async (req, res) => {
  await Cliente.findByIdAndDelete(req.params.id);
  req.session.sucesso = 'Cliente removido.';
  res.redirect('/clientes');
};