const renderCards = require("./renderCards");
const axios = require("axios");

const cajaPeliculas = document.getElementById("cajaPeliculas");

const fetchMovies = async () => {
  try {
    const { data } = await axios("http://localhost:3000/movies");
    console.log(data);
    //  axios sin nada es por defecto axios.get
    if (cajaPeliculas != null) {
      const cards = renderCards(data.movies);
      cajaPeliculas.append(...cards);
    }
    // CARDS equivale al array que devolvió RENDER CARDS, y RENDER CARDS devuelve el array que creó MAP.
  } catch (err) {
    console.log(
      "Hubo un error. Verifica que el codigo o url esten correctos",
      err
    );
  }
};

module.exports = fetchMovies;
