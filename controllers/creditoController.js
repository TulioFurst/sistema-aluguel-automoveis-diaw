const ContratoCredito = require('../models/ContratoCredito');
const PedidoAluguel = require('../models/PedidoAluguel');
const Agente = require('../models/Agente');

exports.listar = async (req, res) => {
  const contratos = await ContratoCredito.find()
    .populate({ path: 'pedido', populate: ['cliente', 'automovel'] })
    .populate('banco')
    .sort({ createdAt: -1 });
  res.render('creditos/index', { contratos });
};

exports.formNovo = async (req, res) => {
  const pedidos = await PedidoAluguel.find({ status: { $in: ['Aprovado', 'Contrato em execução', 'Em análise'] } })
    .populate('cliente')
    .populate('automovel');
  const bancos = await Agente.find({ tipo: 'Banco' }); // Apenas agentes do tipo Banco!
  res.render('creditos/form', { pedidos, bancos });
};

exports.criar = async (req, res) => {
  try {
    const banco = await Agente.findById(req.body.banco);
    if (!banco || banco.tipo !== 'Banco') {
      req.session.erro = 'Regra de negócio: Contrato de crédito só pode ser concedido por um agente do tipo Banco.';
      return res.redirect('/creditos/novo');
    }
    await ContratoCredito.create(req.body);
    req.session.sucesso = 'Contrato de crédito vinculado com sucesso!';
    res.redirect('/creditos');
  } catch (err) {
    req.session.erro = 'Erro ao criar contrato de crédito: ' + err.message;
    res.redirect('/creditos/novo');
  }
};