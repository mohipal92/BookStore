// src/components/BookCard.jsx
// Reusable card component for displaying a single book

import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import toast from "react-hot-toast";

// Props: book object from the database
const BookCard = ({ book }) => {
  const { isLoggedIn } = useAuth();
  const { addToCart } = useCart();

  const handleAddToCart = async () => {
    if (!isLoggedIn) {
      toast.error("Please login to add items to cart");
      return;
    }

    try {
      await addToCart(book._id);
      toast.success(`"${book.title}" added to cart!`);
    } catch (error) {
      toast.error("Failed to add to cart");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-200 flex flex-col">
      {/* Book Cover Image */}
      <Link to={`/books/${book._id}`}>
        <img
          src={book.coverImage}
          alt={book.title}
          className="w-full h-48 object-cover hover:opacity-90 transition-opacity"
        />
      </Link>

      {/* Book Info */}
      <div className="p-4 flex flex-col flex-1">
        {/* Category Badge */}
        <span className="text-xs text-purple-600 font-semibold uppercase tracking-wide mb-1">
          {book.category}
        </span>

        {/* Title */}
        <Link to={`/books/${book._id}`}>
          <h3 className="font-bold text-gray-900 hover:text-purple-600 mb-1 line-clamp-2">
            {book.title}
          </h3>
        </Link>

        {/* Author */}
        <p className="text-sm text-gray-500 mb-2">by {book.author}</p>

        {/* Description preview */}
        <p className="text-sm text-gray-600 line-clamp-2 flex-1 mb-3">
          {book.description}
        </p>

        {/* Price and Add to Cart */}
        <div className="flex items-center justify-between mt-auto">
          <span className="text-lg font-bold text-gray-900">
            ₹{book.price.toLocaleString()}
          </span>

          <button
            onClick={handleAddToCart}
            disabled={book.stock === 0}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              book.stock === 0
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-purple-600 hover:bg-purple-700 text-white"
            }`}
          >
            {book.stock === 0 ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
