// src/utils/api.js
// Central axios instance — all API calls go through here

import axios from "axios";

// Create an axios instance with a base URL
// All requests will automatically prepend this URL
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api", // This hits our backend via vite proxy during dev
});

// ─── Request Interceptor ──────────────────────────────────────────────────────
// Runs before every request — automatically adds the auth token if it exists
api.interceptors.request.use(
  (config) => {
    // Get token from localStorage (stored after login/signup)
    const token = localStorage.getItem("token");

    if (token) {
      // Add token to Authorization header in "Bearer <token>" format
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config; // return the modified config
  },
  (error) => Promise.reject(error)
);

// ─── Response Interceptor ─────────────────────────────────────────────────────
// Runs after every response — handles global errors like token expiry
api.interceptors.response.use(
  (response) => response, // pass through successful responses
  (error) => {
    // If server returns 401 (unauthorized), token may be expired — log user out
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login"; // redirect to login
    }
    return Promise.reject(error);
  }
);

export default api;
