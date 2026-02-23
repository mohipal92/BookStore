// controllers/book.controller.js
// Handles all Book CRUD operations

import Book from "../models/Book.model.js";

// ─── GET /api/books ───────────────────────────────────────────────────────────
// Get all books with optional search and filter
export const getAllBooks = async (req, res) => {
  try {
    const { search, category, minPrice, maxPrice, sort } = req.query;

    // Build a query object dynamically based on what filters are provided
    let query = {};

    // Search by title or author (case-insensitive using regex)
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { author: { $regex: search, $options: "i" } },
      ];
    }

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Filter by price range
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice); // gte = greater than or equal
      if (maxPrice) query.price.$lte = Number(maxPrice); // lte = less than or equal
    }

    // Sorting: "price_asc", "price_desc", "newest"
    let sortOption = {};
    if (sort === "price_asc") sortOption = { price: 1 };
    else if (sort === "price_desc") sortOption = { price: -1 };
    else sortOption = { createdAt: -1 }; // default: newest first

    const books = await Book.find(query).sort(sortOption);

    res.status(200).json({ count: books.length, books });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch books.", error: error.message });
  }
};

// ─── GET /api/books/:id ───────────────────────────────────────────────────────
export const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: "Book not found." });
    }
    res.status(200).json({ book });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch book.", error: error.message });
  }
};

// ─── POST /api/books (Admin only) ────────────────────────────────────────────
export const createBook = async (req, res) => {
  try {
    const { title, author, description, price, category, coverImage, stock } = req.body;

    if (!title || !author || !description || !price || !category) {
      return res.status(400).json({ message: "Please fill in all required fields." });
    }

    const book = await Book.create({ title, author, description, price, category, coverImage, stock });

    res.status(201).json({ message: "Book added successfully!", book });
  } catch (error) {
    res.status(500).json({ message: "Failed to create book.", error: error.message });
  }
};

// ─── PUT /api/books/:id (Admin only) ─────────────────────────────────────────
export const updateBook = async (req, res) => {
  try {
    // { new: true } returns the updated document instead of the old one
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });

    if (!book) {
      return res.status(404).json({ message: "Book not found." });
    }

    res.status(200).json({ message: "Book updated successfully!", book });
  } catch (error) {
    res.status(500).json({ message: "Failed to update book.", error: error.message });
  }
};

// ─── DELETE /api/books/:id (Admin only) ──────────────────────────────────────
export const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found." });
    }

    res.status(200).json({ message: "Book deleted successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete book.", error: error.message });
  }
};
