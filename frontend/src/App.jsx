// src/App.jsx
// Root component — sets up routing and wraps app with context providers

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Context Providers
import { AuthProvider } from "./context/AuthContext.jsx";
import { CartProvider } from "./context/CartContext.jsx";

// Components
import Navbar from "./components/Navbar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

// Pages
import Home from "./pages/Home.jsx";
import Books from "./pages/Books.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Cart from "./pages/Cart.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";

const App = () => {
  return (
    // BrowserRouter enables client-side routing (URL changes without page refresh)
    <BrowserRouter>
      {/* AuthProvider wraps everything so all components can access user state */}
      <AuthProvider>
        {/* CartProvider is inside AuthProvider so it can use useAuth() */}
        <CartProvider>
          {/* Navbar is always visible on every page */}
          <Navbar />

          {/* Toast notifications (success, error popups) */}
          <Toaster position="top-right" />

          {/* Routes — only one matching route renders at a time */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/books" element={<Books />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected — only logged-in users can access */}
            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <Cart />
                </ProtectedRoute>
              }
            />

            {/* Admin-only — requires role: "admin" */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute adminOnly>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            {/* 404 fallback */}
            <Route
              path="*"
              element={
                <div className="text-center py-20">
                  <h2 className="text-4xl font-bold text-gray-300">404</h2>
                  <p className="text-gray-400 mt-2">Page not found</p>
                </div>
              }
            />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
