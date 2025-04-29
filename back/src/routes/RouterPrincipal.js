const { Router } = require("express");
const movieRouter = require("./movieRouters");

const router = Router();

router.use("/movies", movieRouter);

module.exports = router;
