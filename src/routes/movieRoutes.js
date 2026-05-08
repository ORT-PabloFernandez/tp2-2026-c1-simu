import express from "express";
import { getAllMoviesController, getMovieController, getAwardWinnersController } from "../controllers/movieController.js"
import { authMiddleware } from "../middleware/authMiddleware.js"

// TODO (ejercicio 4): importar getAwardWinnersController
// TODO (ejercicio 5): importar searchMoviesController

const router = express.Router();

// TODO (ejercicio 1): GET /  → getAllMoviesController
router.get('/', getAllMoviesController);
router.get('/winners', getAwardWinnersController);
router.get('/:id', authMiddleware, getMovieController);

// TODO (ejercicio 4): GET /winners → getAwardWinnersController  ⚠️ debe ir ANTES de /:id
// TODO (ejercicio 5): GET /search → searchMoviesController       ⚠️ debe ir ANTES de /:id
//
// ⚠️ IMPORTANTE: las rutas con path fijo (/winners, /search) deben definirse
//    ANTES de la ruta dinámica (/:id), porque Express las evalúa en orden.
//    Si /:id se define primero, "winners" y "search" serán interpretados como un id.

export default router;
