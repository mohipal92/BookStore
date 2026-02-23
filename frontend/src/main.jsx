// src/main.jsx
// This is where React mounts to the HTML DOM

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css"; // Global styles including Tailwind

// ReactDOM.createRoot mounts our React app into the <div id="root"> in index.html
ReactDOM.createRoot(document.getElementById("root")).render(
  // StrictMode helps find bugs during development (double-renders components)
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
