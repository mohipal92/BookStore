// src/pages/AdminDashboard.jsx
// Admin panel for managing books (CRUD)

import { useState, useEffect } from "react";
import api from "../utils/api.js";
import toast from "react-hot-toast";

const CATEGORIES = ["Fiction", "Non-Fiction", "Science", "History", "Technology", "Self-Help", "Other"];

// Empty form state — used for creating a new book
const emptyForm = { title: "", author: "", description: "", price: "", category: "Fiction", coverImage: "", stock: "" };

const AdminDashboard = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null); // null = creating new, otherwise = editing
  const [formData, setFormData] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await api.get("/books");
      setBooks(response.data.books);
    } catch {
      toast.error("Failed to load books");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Open form for creating a new book
  const handleOpenCreate = () => {
    setEditingBook(null);
    setFormData(emptyForm);
    setShowForm(true);
  };

  // Open form pre-filled with existing book data for editing
  const handleOpenEdit = (book) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      author: book.author,
      description: book.description,
      price: book.price,
      category: book.category,
      coverImage: book.coverImage,
      stock: book.stock,
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      if (editingBook) {
        // UPDATE existing book
        await api.put(`/books/${editingBook._id}`, formData);
        toast.success("Book updated successfully!");
      } else {
        // CREATE new book
        await api.post("/books", formData);
        toast.success("Book added successfully!");
      }

      setShowForm(false);
      fetchBooks(); // refresh book list
    } catch (err) {
      toast.error(err.response?.data?.message || "Operation failed");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (bookId, bookTitle) => {
    // Confirm before deleting
    if (!window.confirm(`Delete "${bookTitle}"? This cannot be undone.`)) return;

    try {
      await api.delete(`/books/${bookId}`);
      toast.success("Book deleted!");
      fetchBooks();
    } catch {
      toast.error("Failed to delete book");
    }
  };

  if (loading) return <div className="text-center py-20">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard 🛠️</h1>
        <button
          onClick={handleOpenCreate}
          className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-xl font-semibold"
        >
          + Add Book
        </button>
      </div>

      {/* ─── Add/Edit Book Form ────────────────────────────────────────────── */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">
            <h2 className="text-xl font-bold mb-4">{editingBook ? "Edit Book" : "Add New Book"}</h2>

            <form onSubmit={handleSubmit} className="space-y-3">
              {[
                { name: "title", label: "Title", type: "text", placeholder: "Book title" },
                { name: "author", label: "Author", type: "text", placeholder: "Author name" },
                { name: "price", label: "Price (₹)", type: "number", placeholder: "299" },
                { name: "stock", label: "Stock", type: "number", placeholder: "10" },
                { name: "coverImage", label: "Cover Image URL", type: "url", placeholder: "https://..." },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
                  <input
                    type={field.type}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    required={field.name !== "coverImage"}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-300"
                  />
                </div>
              ))}

              {/* Category select */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-300"
                >
                  {CATEGORIES.map((cat) => <option key={cat}>{cat}</option>)}
                </select>
              </div>

              {/* Description textarea */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={3}
                  placeholder="Brief description of the book..."
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-300 resize-none"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white py-2.5 rounded-xl font-semibold"
                >
                  {submitting ? "Saving..." : editingBook ? "Update Book" : "Add Book"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 rounded-xl font-semibold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─── Books Table ───────────────────────────────────────────────────── */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="text-left px-4 py-3">Title</th>
              <th className="text-left px-4 py-3">Author</th>
              <th className="text-left px-4 py-3">Category</th>
              <th className="text-left px-4 py-3">Price</th>
              <th className="text-left px-4 py-3">Stock</th>
              <th className="text-left px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {books.map((book) => (
              <tr key={book._id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-900">{book.title}</td>
                <td className="px-4 py-3 text-gray-600">{book.author}</td>
                <td className="px-4 py-3">
                  <span className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded text-xs">{book.category}</span>
                </td>
                <td className="px-4 py-3">₹{book.price}</td>
                <td className="px-4 py-3">{book.stock}</td>
                <td className="px-4 py-3 flex gap-2">
                  <button
                    onClick={() => handleOpenEdit(book)}
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(book._id, book.title)}
                    className="text-red-500 hover:text-red-700 font-medium"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {books.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            No books yet. Click "Add Book" to get started.
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
