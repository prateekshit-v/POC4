import express from "express";

import {
  addToCart,
  getCart,
  removeFromCart,
  updateCartItemQuantity,
} from "../controllers/cart.controller.js";

const router = express.Router();

router.post("/add", addToCart);
router.get("/detail", getCart);
router.delete("/remove/:itemId", removeFromCart);
router.patch("/update/:itemId", updateCartItemQuantity);

export default router;
