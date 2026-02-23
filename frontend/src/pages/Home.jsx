// src/pages/Home.jsx
// Landing page — hero section + featured books

import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Home = () => {
  const { isLoggedIn } = useAuth();

  return (
    <div className="min-h-screen">
      {/* ─── Hero Section ─────────────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-purple-50 to-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
            Discover Your Next <span className="text-purple-600">Favorite Book</span>
          </h1>
          <p className="text-xl text-gray-500 mb-8 max-w-xl mx-auto">
            Thousands of books, easy browsing, secure checkout. Your one-stop online bookstore.
          </p>

          <div className="flex justify-center gap-4">
            <Link
              to="/books"
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-xl font-semibold text-lg"
            >
              Browse Books
            </Link>
            {!isLoggedIn && (
              <Link
                to="/signup"
                className="border border-purple-600 text-purple-600 hover:bg-purple-50 px-8 py-3 rounded-xl font-semibold text-lg"
              >
                Get Started Free
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ─── Features Section ─────────────────────────────────────────────── */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Why BookStore?</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: "🔍", title: "Easy Search", desc: "Search and filter books by title, author, category, or price range." },
            { icon: "🔒", title: "Secure Account", desc: "JWT-based authentication keeps your account and data safe." },
            { icon: "🛒", title: "Simple Cart", desc: "Add books to cart and manage your purchases in one place." },
          ].map((feature) => (
            <div key={feature.title} className="text-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-500">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
