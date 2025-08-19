const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  train: { type: mongoose.Schema.Types.ObjectId, ref: 'Train' },
  trainSnapshot: { // Store train details at time of booking
    name: String,
    number: String,
    from: String,
    to: String,
    schedule: String
  },
  seats: Number,
  date: Date
});

module.exports = mongoose.model('Booking', BookingSchema);
