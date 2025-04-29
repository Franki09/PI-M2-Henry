const renderCards = require("./renderCards");
const axios = require("axios");

const cajaPeliculas = document.getElementById("cajaPeliculas");

const fetchMovies = async () => {
  try {
    const response = await axios.get(
      "https://students-api.up.railway.app/movies"
    );
    const movies = response.data;
    const cards = renderCards(movies);
    cajaPeliculas.append(...cards);
    // * CARDS equivale al array que devolvió RENDER CARDS, y RENDER CARDS devuelve el array que creó MAP.
  } catch (err) {
    console.log("Hubo un error. Verifica que el codigo o url esten correctos");
  }
};

fetchMovies();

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
