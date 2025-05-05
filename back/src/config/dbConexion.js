require("dotenv").config();
const mongoose = require("mongoose");

const dbConexion = async () => {
  //realiza la conexion con la base de datos
  await mongoose.connect(process.env.MONGO_URI);
};

module.exports = dbConexion;
