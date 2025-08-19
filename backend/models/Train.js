const mongoose = require('mongoose');
const TrainSchema = new mongoose.Schema({
  name: String,
  number: String,
  from: String,
  to: String,
  seats: Number,
  schedule: String
});
module.exports = mongoose.model('Train', TrainSchema);
