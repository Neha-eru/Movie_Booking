const Booking = require('../models/Booking');
const Show = require('../models/Show');

const createBooking = async (req, res) => {
  try {
    const { showId, seats } = req.body;
    const show = await Show.findById(showId);
    if (!show) return res.status(404).json({ message: 'Show not found' });

    const conflict = seats.some(s => show.bookedSeats.includes(s));
    if (conflict) return res.status(400).json({ message: 'Some seats already booked' });

    show.bookedSeats.push(...seats);
    await show.save();

    const booking = await Booking.create({
      user: req.user.id,
      show: showId,
      seats,
      totalAmount: seats.length * show.price
    });

    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate({ path: 'show', populate: { path: 'movie', select: 'title genre' } })
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email')
      .populate({ path: 'show', populate: { path: 'movie', select: 'title' } })
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createBooking, getMyBookings, getAllBookings };
