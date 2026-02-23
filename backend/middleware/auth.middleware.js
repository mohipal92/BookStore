// middleware/auth.middleware.js
// Protects routes — only logged-in users with a valid token can access them

import jwt from "jsonwebtoken";
import User from "../models/User.model.js";

// ─── Verify Token (any logged-in user) ───────────────────────────────────────
export const protect = async (req, res, next) => {
  try {
    // 1. Check if Authorization header exists and starts with "Bearer"
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided. Please log in." });
    }

    // 2. Extract the token (everything after "Bearer ")
    const token = authHeader.split(" ")[1];

    // 3. Verify the token using our secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Find the user from the decoded token's id
    const user = await User.findById(decoded.id).select("-password"); // exclude password
    if (!user) {
      return res.status(401).json({ message: "User not found." });
    }

    // 5. Attach user to request object so next middleware/route can use it
    req.user = user;
    next(); // move to the next middleware or route handler
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
};

// ─── Admin Only ──────────────────────────────────────────────────────────────
export const adminOnly = (req, res, next) => {
  // This runs AFTER protect middleware, so req.user is already set
  if (req.user && req.user.role === "admin") {
    next(); // user is admin, allow access
  } else {
    res.status(403).json({ message: "Access denied. Admins only." });
  }
};
