import express from "express";
import {
  checkFavorite,
  toggleFavorite,
  getFavorites,
} from "../controllers/favorite.controller.js";

const router = express.Router();

router.get("/check/:id", checkFavorite);
router.post("/", toggleFavorite);
router.get("/", getFavorites);

export default router;
