const getPeliculas = require("./fetchMovies");
const postPeliculas = require("./formulario");

document.addEventListener("DOMContentLoaded", () => {
  postPeliculas();
  getPeliculas();
});

//!Aca es donde empieza el bundle
