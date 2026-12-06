const Usuario = require('../models/Usuario');
const Cliente = require('../models/Cliente');
const Agente = require('../models/Agente');

exports.formLogin = (req, res) => {
  if (req.session.usuario) return res.redirect('/dashboard');
  res.render('login');
};

exports.login = async (req, res) => {
  try {
    const { email, senha } = req.body;
    const usuario = await Usuario.findOne({ email });
    if (!usuario || !(await usuario.compararSenha(senha))) {
      req.session.erro = 'E-mail ou senha inválidos.';
      return res.redirect('/login');
    }
    req.session.usuario = {
      id: usuario._id,
      nome: usuario.nome,
      email: usuario.email,
      perfil: usuario.perfil,
      clienteId: usuario.clienteId,
      agenteId: usuario.agenteId,
    };
    res.redirect('/dashboard');
  } catch (err) {
    req.session.erro = 'Erro ao realizar login.';
    res.redirect('/login');
  }
};

exports.formRegistro = (req, res) => {
  res.render('registro');
};

exports.registrar = async (req, res) => {
  try {
    const { nome, email, senha, perfil, cpf, rg, endereco, profissao, cnpj, tipoAgente } = req.body;
    let clienteId = null;
    let agenteId = null;

    if (perfil === 'cliente') {
      const cliente = await Cliente.create({
        nome,
        cpf,
        rg,
        endereco,
        profissao,
        vinculos: [],
      });
      clienteId = cliente._id;
    } else if (perfil === 'agente') {
      const agente = await Agente.create({
        nome,
        cnpj,
        endereco,
        tipo: tipoAgente || 'Empresa',
      });
      agenteId = agente._id;
    }

    await Usuario.create({ nome, email, senha, perfil, clienteId, agenteId });
    req.session.sucesso = 'Cadastro realizado com sucesso! Faça login.';
    res.redirect('/login');
  } catch (err) {
    req.session.erro = 'Erro ao cadastrar usuário: ' + err.message;
    res.redirect('/registro');
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => res.redirect('/login'));
};