// server.js - Entry point of the backend application
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// Import route files
import authRoutes from "./routes/auth.routes.js";
import bookRoutes from "./routes/book.routes.js";
import cartRoutes from "./routes/cart.routes.js";

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ──────────────────────────────────────────────────────────────
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true, // if you're using cookies/auth
  })
);                      // Allow cross-origin requests (React frontend)
app.use(express.json());                // Parse incoming JSON request bodies

// ─── Routes ──────────────────────────────────────────────────────────────────
app.use("/api/auth", authRoutes);       // Auth: signup, login
app.use("/api/books", bookRoutes);      // Books: CRUD
app.use("/api/cart", cartRoutes);       // Cart: add, remove, view

// ─── Root test route ─────────────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({ message: "BookStore API is running 🚀" });
});

// ─── Connect to MongoDB, then start server ────────────────────────────────────
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((error) => {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1);
  });
