const { Router } = require("express");
const movieController = require("../controllers/movieControllers");

const movieRouter = Router();

movieRouter.get("/", movieController);

module.exports = movieRouter;
