// src/pages/Books.jsx
// Shows all books with search, filter, and sort functionality

import { useState, useEffect } from "react";
import api from "../utils/api.js";
import BookCard from "../components/BookCard.jsx";

const CATEGORIES = ["All", "Fiction", "Non-Fiction", "Science", "History", "Technology", "Self-Help", "Other"];

const Books = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Filter and search state
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");

  // Fetch books whenever filters change
  useEffect(() => {
    fetchBooks();
  }, [category, sort]); // re-fetch when category or sort changes

  const fetchBooks = async () => {
    try {
      setLoading(true);

      // Build query parameters
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (category !== "All") params.append("category", category);
      if (sort) params.append("sort", sort);

      const response = await api.get(`/books?${params.toString()}`);
      setBooks(response.data.books);
    } catch (err) {
      setError("Failed to load books. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Handle search on Enter key or button click
  const handleSearch = (e) => {
    e.preventDefault();
    fetchBooks();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Browse Books</h1>

      {/* ─── Search & Filters ─────────────────────────────────────────────── */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-8 flex flex-wrap gap-4 items-center">
        {/* Search input */}
        <form onSubmit={handleSearch} className="flex gap-2 flex-1 min-w-60">
          <input
            type="text"
            placeholder="Search by title or author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2 flex-1 focus:outline-none focus:ring-2 focus:ring-purple-300"
          />
          <button
            type="submit"
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg"
          >
            Search
          </button>
        </form>

        {/* Category filter */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-300"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        {/* Sort */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-300"
        >
          <option value="newest">Newest First</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      {/* ─── Book Grid ────────────────────────────────────────────────────── */}
      {loading ? (
        <div className="text-center py-20 text-gray-400 text-xl">Loading books...</div>
      ) : error ? (
        <div className="text-center py-20 text-red-500">{error}</div>
      ) : books.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-xl mb-2">No books found</p>
          <p className="text-sm">Try adjusting your search or filters</p>
        </div>
      ) : (
        <>
          <p className="text-sm text-gray-500 mb-4">{books.length} book(s) found</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {books.map((book) => (
              // Each BookCard gets the full book object as a prop
              <BookCard key={book._id} book={book} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Books;
