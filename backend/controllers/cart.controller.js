// controllers/cart.controller.js
// Handles cart operations for logged-in users

import User from "../models/User.model.js";

// ─── GET /api/cart ────────────────────────────────────────────────────────────
// Get the logged-in user's cart
export const getCart = async (req, res) => {
  try {
    // Populate means: replace book ObjectId with actual book data from DB
    const user = await User.findById(req.user._id).populate("cart.book");
    res.status(200).json({ cart: user.cart });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch cart.", error: error.message });
  }
};

// ─── POST /api/cart/add ───────────────────────────────────────────────────────
// Add a book to cart or increase quantity if already in cart
export const addToCart = async (req, res) => {
  try {
    const { bookId, quantity = 1 } = req.body;

    const user = await User.findById(req.user._id);

    // Check if this book is already in the cart
    const existingItem = user.cart.find(
      (item) => item.book.toString() === bookId
    );

    if (existingItem) {
      // Book already in cart — just increase quantity
      existingItem.quantity += quantity;
    } else {
      // Add new item to cart
      user.cart.push({ book: bookId, quantity });
    }

    await user.save();

    // Return updated cart with book details
    await user.populate("cart.book");
    res.status(200).json({ message: "Book added to cart!", cart: user.cart });
  } catch (error) {
    res.status(500).json({ message: "Failed to add to cart.", error: error.message });
  }
};

// ─── DELETE /api/cart/remove/:bookId ─────────────────────────────────────────
// Remove a book from cart completely
export const removeFromCart = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    // Filter out the book with the given id
    user.cart = user.cart.filter(
      (item) => item.book.toString() !== req.params.bookId
    );

    await user.save();
    res.status(200).json({ message: "Book removed from cart.", cart: user.cart });
  } catch (error) {
    res.status(500).json({ message: "Failed to remove from cart.", error: error.message });
  }
};

// ─── DELETE /api/cart/clear ───────────────────────────────────────────────────
// Clear the entire cart
export const clearCart = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.user._id, { cart: [] });
    res.status(200).json({ message: "Cart cleared!" });
  } catch (error) {
    res.status(500).json({ message: "Failed to clear cart.", error: error.message });
  }
};
