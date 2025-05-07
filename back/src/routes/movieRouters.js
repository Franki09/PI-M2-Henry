const { Router } = require("express");
const movieControllers = require("../controllers/movieControllers");

const movieRouter = Router();

movieRouter.get("/", movieControllers.getMoviesController);
movieRouter.post("/", movieControllers.postMoviesControler);

module.exports = movieRouter;
