const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema({
  dni: {
    type: String,
    required: [true, 'El DNI es requerido'],
    unique: true,
    match: [/^\d{10}$/, 'El DNI debe tener exactamente 10 dígitos']
  },
  nombres: {
    type: String,
    required: [true, 'Los nombres son requeridos'],
    trim: true,
    minlength: [2, 'Los nombres deben tener al menos 2 caracteres']
  },
  apellidos: {
    type: String,
    required: [true, 'Los apellidos son requeridos'],
    trim: true,
    minlength: [2, 'Los apellidos deben tener al menos 2 caracteres']
  },
  fechaNacimiento: {
    type: Date,
    required: [true, 'La fecha de nacimiento es requerida'],
    validate: {
      validator: function(fecha) {
        const hoy = new Date();
        const edad = hoy.getFullYear() - fecha.getFullYear();
        return edad >= 18 && edad <= 120;
      },
      message: 'Debes ser mayor de 18 años'
    }
  },
  genero: {
    type: String,
    required: [true, 'El género es requerido'],
    enum: ['masculino', 'femenino', 'otro']
  },
  ciudad: {
    type: String,
    required: [true, 'La ciudad es requerida']
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Usuario', usuarioSchema);