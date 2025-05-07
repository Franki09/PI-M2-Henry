const axios = require("axios");

const formulario = () => {
  const forms = document.querySelectorAll(".needs-validation");

  Array.from(forms).forEach((form) => {
    const checkboxes = form.querySelectorAll('input[name="genero"]');
    const feedback = form.querySelector("#feedbackGeneros");

    // Escuchar cambio en los checkboxes
    checkboxes.forEach((cb) => {
      cb.addEventListener("change", () => {
        const algunoMarcado = Array.from(checkboxes).some((cb) => cb.checked);
        if (algunoMarcado) {
          feedback.style.display = "none"; // Ocultar el feedback si hay algo marcado
          checkboxes.forEach((checkbox) =>
            checkbox.classList.remove("is-invalid")
          ); // Quitar la clase 'is-invalid' de todos los checkboxes
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const algunoSeleccionado = Array.from(checkboxes).some(
        (cb) => cb.checked
      );

      // Primero evaluamos si se seleccionó al menos un checkbox
      if (!algunoSeleccionado) {
        feedback.style.display = "block"; // Mostrar feedback si no hay ninguno seleccionado
        checkboxes.forEach((checkbox) => checkbox.classList.add("is-invalid")); // Agregar la clase 'is-invalid' a todos los checkboxes
      } else {
        feedback.style.display = "none"; // Ocultar feedback si hay alguno seleccionado
        checkboxes.forEach((checkbox) =>
          checkbox.classList.remove("is-invalid")
        ); // Quitar la clase 'is-invalid' de todos los checkboxes
      }

      // Activamos el estilo de Bootstrap solo después de procesar el checkbox
      form.classList.add("was-validated");

      // Validamos ambos: los inputs normales y el checkbox personalizado
      if (!form.checkValidity() || !algunoSeleccionado) {
        event.stopPropagation();
        return;
      }

      const selectedGenres = Array.from(
        form.querySelectorAll('input[name="genero"]:checked')
      ).map((checkbox) => checkbox.value);

      const newMovie = {
        title: form.querySelector("#tituloPelicula").value,
        year: form.querySelector("#anioPelicula").value,
        director: form.querySelector("#directorPelicula").value,
        duration: form.querySelector("#duracionPelicula").value,
        genre: selectedGenres,
        rate: form.querySelector("#ratingPelicula").value,
        poster: form.querySelector("#posterPelicula").value,
      };

      axios
        .post("http://localhost:3000/movies", newMovie)
        .then((res) => {
          alert("Película creada con éxito");
          form.reset(); // opcional
          form.classList.remove("was-validated");
        })
        .catch((err) => {
          alert("Error al crear la película");
          console.error(err);
        });
    });
  });
};

module.exports = formulario;
