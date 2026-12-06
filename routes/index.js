const express = require('express');
const router = express.Router();
const { exigirLogin, exigirAgente } = require('../middlewares/authMiddleware');
const authController = require('../controllers/authController');
const clienteController = require('../controllers/clienteController');
const automovelController = require('../controllers/automovelController');
const agenteController = require('../controllers/agenteController');
const pedidoController = require('../controllers/pedidoController');
const creditoController = require('../controllers/creditoController');

const Cliente = require('../models/Cliente');
const Automovel = require('../models/Automovel');
const Agente = require('../models/Agente');
const PedidoAluguel = require('../models/PedidoAluguel');

router.get('/', (req, res) => res.redirect('/dashboard'));

// Autenticação
router.get('/login', authController.formLogin);
router.post('/login', authController.login);
router.get('/registro', authController.formRegistro);
router.post('/registro', authController.registrar);
router.get('/logout', authController.logout);

// Dashboard
router.get('/dashboard', exigirLogin, async (req, res) => {
  const totais = {
    clientes: await Cliente.countDocuments(),
    automoveis: await Automovel.countDocuments(),
    agentes: await Agente.countDocuments(),
    pedidos: await PedidoAluguel.countDocuments(),
  };
  res.render('dashboard', { totais });
});

// Clientes
router.get('/clientes', exigirLogin, clienteController.listar);
router.get('/clientes/novo', exigirLogin, clienteController.formNovo);
router.post('/clientes', exigirLogin, clienteController.criar);
router.get('/clientes/:id/editar', exigirLogin, clienteController.formEditar);
router.put('/clientes/:id', exigirLogin, clienteController.atualizar);
router.delete('/clientes/:id', exigirLogin, clienteController.excluir);

// Automóveis
router.get('/automoveis', exigirLogin, automovelController.listar);
router.get('/automoveis/novo', exigirLogin, automovelController.formNovo);
router.post('/automoveis', exigirLogin, automovelController.criar);
router.get('/automoveis/:id/editar', exigirLogin, automovelController.formEditar);
router.put('/automoveis/:id', exigirLogin, automovelController.atualizar);
router.delete('/automoveis/:id', exigirLogin, automovelController.excluir);

// Agentes
router.get('/agentes', exigirLogin, agenteController.listar);
router.get('/agentes/novo', exigirLogin, agenteController.formNovo);
router.post('/agentes', exigirLogin, agenteController.criar);

// Pedidos de Aluguel
router.get('/pedidos', exigirLogin, pedidoController.listar);
router.get('/pedidos/novo', exigirLogin, pedidoController.formNovo);
router.post('/pedidos', exigirLogin, pedidoController.criar);
router.get('/pedidos/:id/editar', exigirLogin, pedidoController.formEditar);
router.put('/pedidos/:id', exigirLogin, pedidoController.atualizar);
router.post('/pedidos/:id/cancelar', exigirLogin, pedidoController.cancelar);
router.get('/pedidos/:id/avaliar', exigirLogin, exigirAgente, pedidoController.formAvaliar);
router.post('/pedidos/:id/avaliar', exigirLogin, exigirAgente, pedidoController.avaliar);

// Contratos de Crédito
router.get('/creditos', exigirLogin, creditoController.listar);
router.get('/creditos/novo', exigirLogin, exigirAgente, creditoController.formNovo);
router.post('/creditos', exigirLogin, exigirAgente, creditoController.criar);

module.exports = router;