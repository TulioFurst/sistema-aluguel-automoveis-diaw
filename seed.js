require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Usuario = require('./models/Usuario');
const Cliente = require('./models/Cliente');
const Agente = require('./models/Agente');
const Automovel = require('./models/Automovel');
const PedidoAluguel = require('./models/PedidoAluguel');
const ContratoCredito = require('./models/ContratoCredito');

async function popular() {
  await connectDB();

  await Promise.all([
    Usuario.deleteMany({}),
    Cliente.deleteMany({}),
    Agente.deleteMany({}),
    Automovel.deleteMany({}),
    PedidoAluguel.deleteMany({}),
    ContratoCredito.deleteMany({}),
  ]);

  const cliente1 = await Cliente.create({
    nome: 'Túlio Furst Akar',
    cpf: '111.222.333-44',
    rg: 'MG-12.345.678',
    endereco: 'Bairro Sagrada Família, Belo Horizonte - MG',
    profissao: 'Engenheiro de Software / Criador Digital',
    vinculos: [
      { entidadeEmpregadora: 'PUC Minas Tech Lab', rendimento: 3500 },
      { entidadeEmpregadora: 'Google AdSense / YouTube', rendimento: 5200 },
    ],
  });

  const banco1 = await Agente.create({
    nome: 'Banco Minas Cred S.A.',
    cnpj: '12.345.678/0001-99',
    endereco: 'Av. Afonso Pena, 1500 - Centro, BH',
    tipo: 'Banco',
  });

  const empresa1 = await Agente.create({
    nome: 'Localiza Frota BH Ltda',
    cnpj: '98.765.432/0001-11',
    endereco: 'Av. Cristiano Machado, 3000 - BH',
    tipo: 'Empresa',
  });

  await Usuario.create({
    nome: 'Túlio (Cliente)',
    email: 'cliente@teste.com',
    senha: '123',
    perfil: 'cliente',
    clienteId: cliente1._id,
  });

  await Usuario.create({
    nome: 'Analista Banco Minas (Agente)',
    email: 'agente@teste.com',
    senha: '123',
    perfil: 'agente',
    agenteId: banco1._id,
  });

  const carro1 = await Automovel.create({
    marca: 'Toyota',
    modelo: 'Corolla XEi 2.0',
    ano: 2025,
    placa: 'ABC1D23',
    matricula: 'MAT-2025-001',
    proprietarioTipo: 'Empresa',
    proprietarioNome: empresa1.nome,
  });

  const carro2 = await Automovel.create({
    marca: 'Hyundai',
    modelo: 'HB20 Platinum',
    ano: 2024,
    placa: 'XYZ9K88',
    matricula: 'MAT-2024-089',
    proprietarioTipo: 'Banco',
    proprietarioNome: banco1.nome,
  });

  const pedido1 = await PedidoAluguel.create({
    cliente: cliente1._id,
    automovel: carro1._id,
    dataInicio: new Date('2026-12-10'),
    dataFim: new Date('2026-12-20'),
    status: 'Aprovado',
    agenteResponsavel: banco1._id,
    avaliacaoFinanceira: {
      agente: banco1._id,
      dataAnalise: new Date(),
      parecer: 'aprovado',
      observacao: 'Renda comprovada compatível com o período solicitado.',
    },
  });

  await PedidoAluguel.create({
    cliente: cliente1._id,
    automovel: carro2._id,
    dataInicio: new Date('2027-01-05'),
    dataFim: new Date('2027-01-12'),
    status: 'Em análise',
  });

  await ContratoCredito.create({
    pedido: pedido1._id,
    banco: banco1._id,
    valorFinanciado: 2400,
    prazoMeses: 6,
    situacao: 'Ativo',
  });

  console.log('🎉 Banco populado! Logins prontos -> cliente@teste.com (senha: 123) | agente@teste.com (senha: 123)');
  process.exit(0);
}

popular();