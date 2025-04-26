const cajaPeliculas = document.getElementById("cajaPeliculas");

$.get("https://students-api.up.railway.app/movies", (data) => {
  const cards = renderCards(data);
  cajaPeliculas.append(...cards);
});

// * CARDS equivale al array que devolvió RENDER CARDS, y RENDER CARDS devuelve el array que creó MAP.

function renderCards(data) {
  return data.map((movie) => {
    const card = document.createElement("div");
    card.className = "peliIndividual";

    const poster = document.createElement("img");
    poster.src = movie.poster;

    const overlay = document.createElement("div");
    overlay.className = "overlay";

    const title = document.createElement("h2");
    title.innerHTML = movie.title;

    const year = document.createElement("h3");
    year.innerHTML = movie.year;

    const director = document.createElement("h3");
    director.innerHTML = `Director: ${movie.director}`;

    const duration = document.createElement("p");
    duration.innerHTML = movie.duration;

    const genre = document.createElement("p");
    genre.innerHTML = `Genero: ${movie.genre.join(", ")}`;

    const rate = document.createElement("h3");
    rate.innerHTML = `Rating: ${movie.rate}`;

    // ? Todo esto es para una targeta de pelicula, lo que hace mas es recorrer todo el array de data y crear todas las peliculas con este esquema

    overlay.append(title, year, director, duration, genre, rate);
    card.append(poster, overlay);
    // ! El orden de como aparecen en la pagina depende de como los acomodes en este parentesis
    return card;
  });
}

//*Codigo viejo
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
