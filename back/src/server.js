const express = require("express");
const router = require("./routes/RouterPrincipal");
const morgan = require("morgan");
const cors = require("cors");

const app = express(); //* nos devuelve un objeto que tiene todas las propiedades del express

app.use(morgan("dev")); //* ver informacion sobre el servidor en mi terminal
app.use(cors()); //* permitir realizar peticiones desde el front al nuestro servidor
app.use(express.json()); //* transforma el pedido de un objeto json a uno de javaScript

app.use(router); //* nos redirige hacia la ruta principal (en RouterPrincipal)

module.exports = app;
