const Movie = require("../models/Movie");

const getMovies = async () => {
  const movies = await Movie.find();
  // console.log(movies);
  return movies;
};

const postMovies = async (movie) => {
  const newMovie = await Movie.create(movie);
  return newMovie;
};

module.exports = { getMovies, postMovies };
