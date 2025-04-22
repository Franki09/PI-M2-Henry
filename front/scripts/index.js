// console.log(tempData);

const cajaPeliculas = document.getElementById("cajaPeliculas");

const cards = tempData.map(movie => {
  const card = document.createElement("div");
  card.className = "peliIndividual";
  card.innerHTML = `
    
    <h2>${movie.title}</h2>
    <p>Año:${movie.year}</p>
    <img src="${movie.poster}" alt="${movie.title}" class="movie-poster">
    <p>Director:${movie.director}</p>
    <p>Duración: ${movie.duration}</p>
    <p>Género: ${movie.genre.join(", ")}</p>
    <p>Calificación: ${movie.rate}</p>
  `;
  return card;
});

cajaPeliculas.append(...cards);