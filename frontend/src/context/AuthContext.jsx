// src/context/AuthContext.jsx
// React Context — shares auth state (user, token) across all components
// without prop drilling (passing props through many levels)

import { createContext, useContext, useState, useEffect } from "react";
import api from "../utils/api.js";

// 1. Create the context (like creating a "global variable container")
const AuthContext = createContext(null);

// 2. Provider component — wraps the whole app and provides auth state
export const AuthProvider = ({ children }) => {
  // Read initial state from localStorage (persists across page refreshes)
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const [token, setToken] = useState(() => localStorage.getItem("token") || null);
  const [loading, setLoading] = useState(false);

  // Computed value: true if user is logged in
  const isLoggedIn = !!token;
  const isAdmin = user?.role === "admin";

  // ─── Login ────────────────────────────────────────────────────────────────
  const login = async (email, password) => {
    setLoading(true);
    const response = await api.post("/auth/login", { email, password });
    const { token: newToken, user: userData } = response.data;

    // Save to state
    setToken(newToken);
    setUser(userData);

    // Save to localStorage so it persists on refresh
    localStorage.setItem("token", newToken);
    localStorage.setItem("user", JSON.stringify(userData));
    setLoading(false);
    return response.data;
  };

  // ─── Signup ───────────────────────────────────────────────────────────────
  const signup = async (name, email, password) => {
    setLoading(true);
    const response = await api.post("/auth/signup", { name, email, password });
    const { token: newToken, user: userData } = response.data;

    setToken(newToken);
    setUser(userData);
    localStorage.setItem("token", newToken);
    localStorage.setItem("user", JSON.stringify(userData));
    setLoading(false);
    return response.data;
  };

  // ─── Logout ───────────────────────────────────────────────────────────────
  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  // Value provided to all child components via useAuth() hook
  const value = { user, token, isLoggedIn, isAdmin, loading, login, signup, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// 3. Custom hook — makes it easy to use auth context in any component
// Usage: const { user, login, logout } = useAuth();
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return context;
};
