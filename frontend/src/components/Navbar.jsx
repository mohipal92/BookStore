// src/components/Navbar.jsx
// Top navigation bar shown on every page

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, isLoggedIn, isAdmin, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully!");
    navigate("/");
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-purple-600 flex items-center gap-2">
          📚 BookStore
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          <Link to="/books" className="text-gray-600 hover:text-purple-600 font-medium">
            Browse Books
          </Link>

          {/* Show admin dashboard link if user is admin */}
          {isAdmin && (
            <Link to="/admin" className="text-gray-600 hover:text-purple-600 font-medium">
              Admin Dashboard
            </Link>
          )}

          {/* Cart icon with item count badge */}
          {isLoggedIn && (
            <Link to="/cart" className="relative text-gray-600 hover:text-purple-600">
              🛒
              {/* Show badge only if cart has items */}
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          )}

          {/* Auth buttons */}
          {isLoggedIn ? (
            <div className="flex items-center gap-3">
              <span className="text-gray-500 text-sm">Hi, {user.name}!</span>
              <button
                onClick={handleLogout}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="text-gray-600 hover:text-purple-600 font-medium px-3 py-2"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
