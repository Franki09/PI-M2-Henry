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

eval("const cajaPeliculas = document.getElementById(\"cajaPeliculas\");\r\n\r\n$.get(\"https://students-api.up.railway.app/movies\", (data) => {\r\n  const cards = renderCards(data);\r\n  cajaPeliculas.append(...cards);\r\n});\r\n\r\n// * CARDS equivale al array que devolvió RENDER CARDS, y RENDER CARDS devuelve el array que creó MAP.\r\n\r\nfunction renderCards(data) {\r\n  return data.map((movie) => {\r\n    const card = document.createElement(\"div\");\r\n    card.className = \"peliIndividual\";\r\n\r\n    const poster = document.createElement(\"img\");\r\n    poster.src = movie.poster;\r\n\r\n    const overlay = document.createElement(\"div\");\r\n    overlay.className = \"overlay\";\r\n\r\n    const title = document.createElement(\"h2\");\r\n    title.innerHTML = movie.title;\r\n\r\n    const year = document.createElement(\"h3\");\r\n    year.innerHTML = movie.year;\r\n\r\n    const director = document.createElement(\"h3\");\r\n    director.innerHTML = `Director: ${movie.director}`;\r\n\r\n    const duration = document.createElement(\"p\");\r\n    duration.innerHTML = movie.duration;\r\n\r\n    const genre = document.createElement(\"p\");\r\n    genre.innerHTML = `Genero: ${movie.genre.join(\", \")}`;\r\n\r\n    const rate = document.createElement(\"h3\");\r\n    rate.innerHTML = `Rating: ${movie.rate}`;\r\n\r\n    // ? Todo esto es para una targeta de pelicula, lo que hace mas es recorrer todo el array de data y crear todas las peliculas con este esquema\r\n\r\n    overlay.append(title, year, director, duration, genre, rate);\r\n    card.append(poster, overlay);\r\n    // ! El orden de como aparecen en la pagina depende de como los acomodes en este parentesis\r\n    return card;\r\n  });\r\n}\r\n\r\n//*Codigo viejo\r\n// const cajaPeliculas = document.getElementById(\"cajaPeliculas\");\r\n\r\n// $.get(\"https://students-api.up.railway.app/movies\", (data) => {\r\n//   const cards = renderCards(data)\r\n//   cajaPeliculas.append(...cards);\r\n// });\r\n\r\n// function renderCards(data) {\r\n//   return data.map(movie => {\r\n//     const card = document.createElement(\"div\");\r\n//     card.className = \"peliIndividual\";\r\n//     card.innerHTML = `\r\n\r\n//     <h2>${movie.title}</h2>\r\n//     <p>Año:${movie.year}</p>\r\n//     <img src=\"${movie.poster}\" alt=\"${movie.title}\" class=\"movie-poster\">\r\n//     <p>Director:${movie.director}</p>\r\n//     <p>Duración: ${movie.duration}</p>\r\n//     <p>Género: ${movie.genre.join(\", \")}</p>\r\n//     <p>Calificación: ${movie.rate}</p>  `;\r\n//     return card;\r\n//   });\r\n// };\r\n\n\n//# sourceURL=webpack://front/./scripts/index.js?");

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