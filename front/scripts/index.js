const renderCards = require("./renderCards");
const axios = require("axios");
const crearPeliculas = require("./formulario");

const cajaPeliculas = document.getElementById("cajaPeliculas");

document.addEventListener("DOMContentLoaded", () => {
  crearPeliculas();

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

  fetchMovies();
});

//!Codigo viejo
// const cajaPeliculas = document.getElementById("cajaPeliculas");

// $.get("https://students-api.up.railway.app/movies", (data) => {
//   const cards = renderCards(data)
//   cajaPeliculas.append(...cards);
// });

// function renderCards(data) {
//   return data.map(movie => {
//     const card = document.createElement("div");
//     card.className = "peliIndividual";
//     card.innerHTML = `

//     <h2>${movie.title}</h2>
//     <p>Año:${movie.year}</p>
//     <img src="${movie.poster}" alt="${movie.title}" class="movie-poster">
//     <p>Director:${movie.director}</p>
//     <p>Duración: ${movie.duration}</p>
//     <p>Género: ${movie.genre.join(", ")}</p>
//     <p>Calificación: ${movie.rate}</p>  `;
//     return card;
//   });
// };
