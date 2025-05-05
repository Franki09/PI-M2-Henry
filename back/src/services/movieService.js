const Movie = require("../models/Movie");

const getMovies = async () => {
  return await Movie.find();
};

module.exports = getMovies;
