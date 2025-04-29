const express = require("express");
const router = require("./routes/RouterPrincipal");

const app = express();
app.use(router);

module.exports = app;
