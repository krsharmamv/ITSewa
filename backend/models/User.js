const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['CUSTOMER', 'TECHNICIAN', 'ADMIN'], 
    default: 'CUSTOMER' 
  },
  phone: String,
  avatar: String,
  location: String,
  isVerified: { type: Boolean, default: false },
  // Technician specific fields
  skills: [{ type: String }],
  rating: { type: Number, default: 0 },
  walletBalance: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);