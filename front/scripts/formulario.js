const axios = require("axios");

// document.addEventListener("DOMContentLoaded", () => {
//   "use strict";

const formulario = () => {
  const forms = document.querySelectorAll(".needs-validation");

  // Recorrer todos esos formularios y prevenir el envío si no son válidos
  Array.from(forms).forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      form.classList.add("was-validated");
      if (!form.checkValidity()) {
        event.stopPropagation();
      } else {
        const selectedGenres = Array.from(
          document.querySelectorAll('input[name="genero"]:checked')
        ).map((checkbox) => checkbox.value);

        const newMovie = {
          title: document.querySelector("#tituloPelicula").value,
          year: document.querySelector("#anioPelicula").value,
          director: document.querySelector("#directorPelicula").value,
          duration: document.querySelector("#duracionPelicula").value,
          genre: selectedGenres,
          rate: document.querySelector("#ratingPelicula").value,
          poster: document.querySelector("#posterPelicula").value,
        };

        axios
          .post("http://localhost:3000/movies", newMovie)
          .then((res) => {
            alert("Película creada con éxito");
          })
          .catch((err) => {
            alert("Error al crear la película");
            console.error(err);
          });
      }
      false;
    });
  });
};

module.exports = formulario;
