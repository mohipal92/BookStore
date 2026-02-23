// routes/auth.routes.js
// Defines the URL endpoints for authentication

import express from "express";
import { signup, login, getMe } from "../controllers/auth.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// Public routes (no token needed)
router.post("/signup", signup);
router.post("/login", login);

// Protected route (token required)
router.get("/me", protect, getMe);

export default router;
