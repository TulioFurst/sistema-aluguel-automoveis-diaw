const mongoose = require('mongoose');

const vinculoSchema = new mongoose.Schema({
  entidadeEmpregadora: { type: String, required: true, trim: true },
  rendimento: { type: Number, required: true, min: 0 },
}, { _id: false });

const clienteSchema = new mongoose.Schema({
  nome: { type: String, required: true, trim: true },
  cpf: { type: String, required: true, unique: true, trim: true },
  rg: { type: String, required: true, trim: true },
  endereco: { type: String, required: true, trim: true },
  profissao: { type: String, required: true, trim: true },
  vinculos: {
    type: [vinculoSchema],
    validate: {
      validator: function (arr) {
        return arr.length <= 3;
      },
      message: 'Um cliente pode possuir no máximo três vínculos empregatícios/rendimentos.',
    },
  },
}, { timestamps: true });

module.exports = mongoose.model('Cliente', clienteSchema);