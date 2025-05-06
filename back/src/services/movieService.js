const Movie = require("../models/Movie");

const getMovies = async () => {
  const movies = await Movie.find();
  // console.log(movies);

  return movies;
};

module.exports = { getMovies };
