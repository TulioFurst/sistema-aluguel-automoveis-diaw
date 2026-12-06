const mongoose = require('mongoose');

const avaliacaoFinanceiraSchema = new mongoose.Schema({
  agente: { type: mongoose.Schema.Types.ObjectId, ref: 'Agente', required: true },
  dataAnalise: { type: Date, default: Date.now },
  parecer: { type: String, enum: ['aprovado', 'reprovado'], required: true },
  observacao: { type: String, trim: true },
}, { _id: false });

const pedidoAluguelSchema = new mongoose.Schema({
  cliente: { type: mongoose.Schema.Types.ObjectId, ref: 'Cliente', required: true },
  automovel: { type: mongoose.Schema.Types.ObjectId, ref: 'Automovel', required: true },
  dataInicio: { type: Date, required: true },
  dataFim: { type: Date, required: true },
  dataCriacao: { type: Date, default: Date.now },
  status: {
    type: String,
    enum: ['Em análise', 'Aprovado', 'Reprovado', 'Cancelado', 'Contrato em execução'],
    default: 'Em análise',
  },
  agenteResponsavel: { type: mongoose.Schema.Types.ObjectId, ref: 'Agente', default: null },
  avaliacaoFinanceira: { type: avaliacaoFinanceiraSchema, default: null },
}, { timestamps: true });

module.exports = mongoose.model('PedidoAluguel', pedidoAluguelSchema);