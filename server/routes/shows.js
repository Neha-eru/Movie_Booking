const router = require('express').Router();
const { getShows, getShow, addShow, deleteShow } = require('../controllers/showController');
const { auth, adminOnly } = require('../middleware/auth');

router.get('/', getShows);
router.get('/:id', getShow);
router.post('/', auth, adminOnly, addShow);
router.delete('/:id', auth, adminOnly, deleteShow);

module.exports = router;
