const mongoose = require('mongoose');

const automovelSchema = new mongoose.Schema({
  marca: { type: String, required: true, trim: true },
  modelo: { type: String, required: true, trim: true },
  ano: { type: Number, required: true },
  placa: { type: String, required: true, unique: true, uppercase: true, trim: true },
  matricula: { type: String, required: true, unique: true, trim: true },
  proprietarioTipo: { type: String, enum: ['Cliente', 'Empresa', 'Banco'], required: true },
  proprietarioNome: { type: String, required: true, trim: true },
}, { timestamps: true });

module.exports = mongoose.model('Automovel', automovelSchema);