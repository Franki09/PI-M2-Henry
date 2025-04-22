// console.log(tempData);

const cajaPeliculas = document.getElementById("cajaPeliculas");

// Usando .map() para crear un array de tarjetas
const cards = tempData.map(movie => {
    const card = document.createElement("div");
    card.className = "peliIndividual";
    card.innerHTML = `
    
    <h2>${movie.title}</h2>
    <p><strong>Año:</strong> ${movie.year}</p>
    <img src="${movie.poster}" alt="${movie.title}" class="movie-poster">
    <p><strong>Director:</strong> ${movie.director}</p>
    <p><strong>Duración:</strong> ${movie.duration}</p>
    <p><strong>Género:</strong> ${movie.genre.join(", ")}</p>
    <p><strong>Calificación:</strong> ${movie.rate}</p>
  `;
    return card;
});

// Añadir todas las tarjetas al contenedor
cajaPeliculas.append(...cards);