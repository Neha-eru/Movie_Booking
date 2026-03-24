const Show = require('../models/Show');

const getShows = async (req, res) => {
  try {
    const filter = req.query.movie ? { movie: req.query.movie } : {};
    const shows = await Show.find(filter).populate('movie', 'title genre duration');
    res.json(shows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getShow = async (req, res) => {
  try {
    const show = await Show.findById(req.params.id).populate('movie');
    if (!show) return res.status(404).json({ message: 'Show not found' });
    res.json(show);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const addShow = async (req, res) => {
  try {
    const show = await Show.create(req.body);
    res.status(201).json(show);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteShow = async (req, res) => {
  try {
    await Show.findByIdAndDelete(req.params.id);
    res.json({ message: 'Show deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getShows, getShow, addShow, deleteShow };
