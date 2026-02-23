// routes/book.routes.js
// Defines the URL endpoints for book operations

import express from "express";
import {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} from "../controllers/book.controller.js";
import { protect, adminOnly } from "../middleware/auth.middleware.js";

const router = express.Router();

// Public routes — anyone can view books
router.get("/", getAllBooks);
router.get("/:id", getBookById);

// Admin-only routes — must be logged in AND have role: "admin"
// protect → checks token first, then adminOnly → checks role
router.post("/", protect, adminOnly, createBook);
router.put("/:id", protect, adminOnly, updateBook);
router.delete("/:id", protect, adminOnly, deleteBook);

export default router;
