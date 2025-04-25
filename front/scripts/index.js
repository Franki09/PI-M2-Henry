
const cajaPeliculas = document.getElementById("cajaPeliculas");

$.get("https://students-api.up.railway.app/movies", (data) => {
  const cards = renderCards(data)
  cajaPeliculas.append(...cards);
});

function renderCards(data) {
  return data.map(movie => {
    const card = document.createElement("div");
    card.className = "peliIndividual";
    card.innerHTML = `
    
    <h2>${movie.title}</h2>
    <p>Año:${movie.year}</p>
    <img src="${movie.poster}" alt="${movie.title}" class="movie-poster">
    <p>Director:${movie.director}</p>
    <p>Duración: ${movie.duration}</p>
    <p>Género: ${movie.genre.join(", ")}</p>
    <p>Calificación: ${movie.rate}</p>  `;
    return card;
  });
};




