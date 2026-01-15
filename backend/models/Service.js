const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['Hardware Repair', 'Software & OS', 'Networking', 'Cloud Services', 'CCTV & Security'],
    required: true 
  },
  description: String,
  basePrice: { type: Number, required: true },
  isHourly: { type: Boolean, default: false },
  image: String,
  remoteAvailable: { type: Boolean, default: false },
  active: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);