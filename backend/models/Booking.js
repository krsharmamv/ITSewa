const mongoose = require('mongoose');

const timelineSchema = new mongoose.Schema({
  status: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  note: String
});

const bookingSchema = new mongoose.Schema({
  serviceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  technicianId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { 
    type: String, 
    enum: ['REQUESTED', 'ASSIGNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'DISPUTED'],
    default: 'REQUESTED'
  },
  date: Date,
  timeSlot: String,
  location: {
    address: String,
    lat: Number,
    lng: Number
  },
  urgency: {
    type: String,
    enum: ['STANDARD', 'URGENT', 'EMERGENCY'],
    default: 'STANDARD'
  },
  description: String,
  totalAmount: Number,
  isRemote: Boolean,
  timeline: [timelineSchema],
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);