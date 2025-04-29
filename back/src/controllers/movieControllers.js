const movieController = (req, res) => {
  res
    .status(200)
    .send("Proximamente estaran disponible los datos de las peliculas");
};

module.exports = movieController;
