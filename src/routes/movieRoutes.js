import express from "express";

import {
  getAllMoviesController,
  getMovieController,
  getAwardWinnersController,
  searchMoviesController
} from "../controllers/movieController.js";

import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET /api/movies
router.get("/", getAllMoviesController);

// ⚠️ Estas van antes de /:id
router.get("/winners", getAwardWinnersController);
router.get("/search", searchMoviesController);

// GET /api/movies/:id
router.get("/:id", authMiddleware, getMovieController);

export default router;