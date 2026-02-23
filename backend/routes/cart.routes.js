// routes/cart.routes.js
// Defines the URL endpoints for cart operations

import express from "express";
import { getCart, addToCart, removeFromCart, clearCart } from "../controllers/cart.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// All cart routes require authentication
router.get("/", protect, getCart);
router.post("/add", protect, addToCart);
router.delete("/remove/:bookId", protect, removeFromCart);
router.delete("/clear", protect, clearCart);

export default router;
