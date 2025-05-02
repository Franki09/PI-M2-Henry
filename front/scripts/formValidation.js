// Ejemplo inicial de JavaScript para deshabilitar el envío de formularios si hay campos inválidos
document.addEventListener("DOMContentLoaded", () => {
  "use strict"; // Modo estricto: ayuda a evitar errores comunes

  // Obtener todos los formularios a los que queremos aplicar estilos de validación personalizados de Bootstrap
  const forms = document.querySelectorAll(".needs-validation");

  // Recorrer todos esos formularios y prevenir el envío si no son válidos
  Array.from(forms).forEach((form) => {
    form.addEventListener(
      "submit",
      (event) => {
        // Si el formulario no es válido
        if (!form.checkValidity()) {
          event.preventDefault(); // Evita que se envíe el formulario
          event.stopPropagation(); // Detiene la propagación del evento
        }

        // Añade la clase 'was-validated' al formulario para activar los estilos de validación de Bootstrap
        form.classList.add("was-validated");
      },
      false
    );
  });
})();
