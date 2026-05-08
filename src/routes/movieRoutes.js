import express from "express";
// TODO (ejercicio 1): importar getAllMoviesController desde movieController.js
// TODO (ejercicio 2): importar getMovieController y authMiddleware
// TODO (ejercicio 4): importar getAwardWinnersController
// TODO (ejercicio 5): importar searchMoviesController
import {
  getAllMoviesController,
  getMovieController,
  getAwardWinnersController,
  searchMoviesController,
} from "../controllers/movieController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// TODO (ejercicio 1): GET /  → getAllMoviesController
router.get("/", getAllMoviesController);
// TODO (ejercicio 4): GET /winners → getAwardWinnersController  ⚠️ debe ir ANTES de /:id
router.get("/winners", getAwardWinnersController);
// TODO (ejercicio 5): GET /search → searchMoviesController       ⚠️ debe ir ANTES de /:id
router.get("/search", searchMoviesController);
// TODO (ejercicio 2): GET /:id → authMiddleware, getMovieController
router.get("/:id", authMiddleware, getMovieController);

export default router;
