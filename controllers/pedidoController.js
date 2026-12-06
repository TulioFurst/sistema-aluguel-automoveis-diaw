const PedidoAluguel = require('../models/PedidoAluguel');
const Cliente = require('../models/Cliente');
const Automovel = require('../models/Automovel');
const Agente = require('../models/Agente');

exports.listar = async (req, res) => {
  const user = req.session.usuario;
  const filtro = user.perfil === 'cliente' && user.clienteId ? { cliente: user.clienteId } : {};
  const pedidos = await PedidoAluguel.find(filtro)
    .populate('cliente')
    .populate('automovel')
    .populate('agenteResponsavel')
    .populate('avaliacaoFinanceira.agente')
    .sort({ createdAt: -1 });

  res.render('pedidos/index', { pedidos });
};

exports.formNovo = async (req, res) => {
  const clientes = await Cliente.find();
  const automoveis = await Automovel.find();
  res.render('pedidos/form', { pedido: null, clientes, automoveis });
};

exports.criar = async (req, res) => {
  try {
    const user = req.session.usuario;
    const clienteId = user.perfil === 'cliente' && user.clienteId ? user.clienteId : req.body.cliente;
    await PedidoAluguel.create({
      cliente: clienteId,
      automovel: req.body.automovel,
      dataInicio: req.body.dataInicio,
      dataFim: req.body.dataFim,
      status: 'Em análise',
    });
    req.session.sucesso = 'Pedido de aluguel criado com sucesso!';
    res.redirect('/pedidos');
  } catch (err) {
    req.session.erro = err.message;
    res.redirect('/pedidos/novo');
  }
};

exports.formEditar = async (req, res) => {
  const pedido = await PedidoAluguel.findById(req.params.id);
  const user = req.session.usuario;
  if (user.perfil === 'cliente' && String(pedido.cliente) !== String(user.clienteId)) {
    req.session.erro = 'Você só pode editar seus próprios pedidos.';
    return res.redirect('/pedidos');
  }
  const clientes = await Cliente.find();
  const automoveis = await Automovel.find();
  res.render('pedidos/form', { pedido, clientes, automoveis });
};

exports.atualizar = async (req, res) => {
  try {
    const pedido = await PedidoAluguel.findById(req.params.id);
    const user = req.session.usuario;
    if (user.perfil === 'cliente' && String(pedido.cliente) !== String(user.clienteId)) {
      req.session.erro = 'Você só pode editar seus próprios pedidos.';
      return res.redirect('/pedidos');
    }
    if (pedido.status === 'Cancelado') {
      req.session.erro = 'Pedidos cancelados não podem ser alterados.';
      return res.redirect('/pedidos');
    }
    pedido.automovel = req.body.automovel;
    pedido.dataInicio = req.body.dataInicio;
    pedido.dataFim = req.body.dataFim;
    await pedido.save();
    req.session.sucesso = 'Pedido atualizado!';
    res.redirect('/pedidos');
  } catch (err) {
    req.session.erro = err.message;
    res.redirect('/pedidos');
  }
};

exports.cancelar = async (req, res) => {
  const pedido = await PedidoAluguel.findById(req.params.id);
  const user = req.session.usuario;
  if (user.perfil === 'cliente' && String(pedido.cliente) !== String(user.clienteId)) {
    req.session.erro = 'Você só pode cancelar seus próprios pedidos.';
    return res.redirect('/pedidos');
  }
  pedido.status = 'Cancelado';
  await pedido.save();
  req.session.sucesso = 'Pedido cancelado pelo cliente.';
  res.redirect('/pedidos');
};

exports.formAvaliar = async (req, res) => {
  const pedido = await PedidoAluguel.findById(req.params.id).populate('cliente').populate('automovel');
  if (pedido.status === 'Cancelado') {
    req.session.erro = 'Regra de negócio: Um pedido cancelado não pode ser avaliado ou aprovado.';
    return res.redirect('/pedidos');
  }
  const agentes = await Agente.find();
  res.render('pedidos/avaliar', { pedido, agentes });
};

exports.avaliar = async (req, res) => {
  try {
    const pedido = await PedidoAluguel.findById(req.params.id);
    // Regra 3: Pedido cancelado não pode ser aprovado ou colocado em execução
    if (pedido.status === 'Cancelado') {
      req.session.erro = 'Pedido cancelado não pode ser aprovado ou colocado em execução.';
      return res.redirect('/pedidos');
    }

    const { agenteId, parecer, observacao, iniciarExecucao } = req.body;
    pedido.agenteResponsavel = agenteId;
    pedido.avaliacaoFinanceira = {
      agente: agenteId,
      dataAnalise: new Date(),
      parecer,
      observacao,
    };

    if (parecer === 'aprovado') {
      pedido.status = iniciarExecucao === 'sim' ? 'Contrato em execução' : 'Aprovado';
    } else {
      pedido.status = 'Reprovado';
    }

    await pedido.save();
    req.session.sucesso = `Avaliação registrada! Status atualizado para: ${pedido.status}`;
    res.redirect('/pedidos');
  } catch (err) {
    req.session.erro = err.message;
    res.redirect('/pedidos');
  }
};