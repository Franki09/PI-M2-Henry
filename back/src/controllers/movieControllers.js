const movieServices = require("../services/movieService");

const movieController = async (req, res) => {
  console.log("Hola");

  try {
    console.log("Estas son las movies", movies);
    const movies = await movieServices.getMovies();

    res.status(200).json({ movies });
  } catch (error) {
    res.status(500).json({
      error: "Error interno del servidor",
    });
  }
};

module.exports = movieController;
