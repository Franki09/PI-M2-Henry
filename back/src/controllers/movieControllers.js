const movieServices = require("../services/movieService");

const getMoviesController = async (req, res) => {
  try {
    const movies = await movieServices.getMovies();

    res.status(200).json({ movies });
  } catch (error) {
    res.status(500).json({
      error: "Error interno del servidor",
    });
  }
};

const postMoviesControler = async (req, res) => {
  try {
    const { title, year, director, duration, genre, rate, poster } = req.body;
    const newMovie = await movieServices.postMovies({
      title,
      year,
      director,
      duration,
      genre,
      rate,
      poster,
    });
    res.status(201).json({ newMovie });
  } catch (error) {
    res.status(500).json({
      error: "Error al crear la película",
    });
  }
};

module.exports = { getMoviesController, postMoviesControler };
