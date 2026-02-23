// src/components/ProtectedRoute.jsx
// Wrapper component — if user is not logged in (or not admin), redirect them

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

// adminOnly prop: if true, also require admin role
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { isLoggedIn, isAdmin } = useAuth();

  // Not logged in → redirect to login page
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  // Logged in but not admin, and route requires admin → redirect to home
  if (adminOnly && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  // All checks passed → render the protected page
  return children;
};

export default ProtectedRoute;
