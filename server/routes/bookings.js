const router = require('express').Router();
const { createBooking, getMyBookings, getAllBookings } = require('../controllers/bookingController');
const { auth, adminOnly } = require('../middleware/auth');

router.post('/', auth, createBooking);
router.get('/my', auth, getMyBookings);
router.get('/all', auth, adminOnly, getAllBookings);

module.exports = router;
