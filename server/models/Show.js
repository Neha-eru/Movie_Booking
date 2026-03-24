const mongoose = require('mongoose');

const showSchema = new mongoose.Schema({
  movie: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie', required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  hall: { type: String, required: true },
  totalSeats: { type: Number, default: 50 },
  bookedSeats: [{ type: Number }],
  price: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Show', showSchema);
