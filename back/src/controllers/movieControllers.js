const movieServices = require("../services/movieService");

const movieController = async (req, res) => {
  try {
    const movies = await movieServices.getMovies();

    res.status(200).json(movies);
    // .send("Proximamente estaran disponible los datos de las peliculas");
  } catch (error) {
    res.status(500).json({
      error: "Error interno del servidor",
    });
  }
};

module.exports = movieController;
