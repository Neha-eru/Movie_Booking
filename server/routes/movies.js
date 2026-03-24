const router = require('express').Router();
const { getMovies, getMovie, addMovie, deleteMovie } = require('../controllers/movieController');
const { auth, adminOnly } = require('../middleware/auth');

router.get('/', getMovies);
router.get('/:id', getMovie);
router.post('/', auth, adminOnly, addMovie);
router.delete('/:id', auth, adminOnly, deleteMovie);

module.exports = router;
