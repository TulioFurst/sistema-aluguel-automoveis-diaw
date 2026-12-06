const mongoose = require('mongoose');

const contratoCreditoSchema = new mongoose.Schema({
  pedido: { type: mongoose.Schema.Types.ObjectId, ref: 'PedidoAluguel', required: true, unique: true },
  banco: { type: mongoose.Schema.Types.ObjectId, ref: 'Agente', required: true },
  valorFinanciado: { type: Number, required: true, min: 1 },
  prazoMeses: { type: Number, required: true, min: 1 },
  situacao: {
    type: String,
    enum: ['Ativo', 'Quitado', 'Pendente', 'Cancelado'],
    default: 'Ativo',
  },
}, { timestamps: true });

module.exports = mongoose.model('ContratoCredito', contratoCreditoSchema);