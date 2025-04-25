/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./scripts/index.js":
/*!**************************!*\
  !*** ./scripts/index.js ***!
  \**************************/
/***/ (() => {

eval("\r\nconst cajaPeliculas = document.getElementById(\"cajaPeliculas\");\r\n\r\n$.get(\"https://students-api.up.railway.app/movies\", (data) => {\r\n  const cards = renderCards(data)\r\n  cajaPeliculas.append(...cards);\r\n});\r\n\r\nfunction renderCards(data) {\r\n  return data.map(movie => {\r\n    const card = document.createElement(\"div\");\r\n    card.className = \"peliIndividual\";\r\n    card.innerHTML = `\r\n    \r\n    <h2>${movie.title}</h2>\r\n    <p>Año:${movie.year}</p>\r\n    <img src=\"${movie.poster}\" alt=\"${movie.title}\" class=\"movie-poster\">\r\n    <p>Director:${movie.director}</p>\r\n    <p>Duración: ${movie.duration}</p>\r\n    <p>Género: ${movie.genre.join(\", \")}</p>\r\n    <p>Calificación: ${movie.rate}</p>  `;\r\n    return card;\r\n  });\r\n};\r\n\r\n\r\n\r\n\r\n\n\n//# sourceURL=webpack://front/./scripts/index.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["./scripts/index.js"]();
/******/ 	
/******/ })()
;