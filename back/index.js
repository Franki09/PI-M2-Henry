const app = require("./src/server");
const dbConexion = require("./src/config/dbConexion");

dbConexion()
  .then((res) => {
    app.listen(3000, () => {
      console.log("Servidor funcionando y conectado a MongoDB correctamente");
    });
  })
  .catch((err) => {
    console.log("Error al conectar");
  });
