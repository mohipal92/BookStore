# 📚 BookStore — MERN Stack App

A full-stack BookStore web application with user authentication, book browsing, cart, and an admin dashboard.

**Tech Stack:** React.js · Express.js · Node.js · MongoDB · Tailwind CSS · JWT · Axios

---

## 📁 Project Structure

```
bookstore/
├── backend/
│   ├── controllers/       # Business logic
│   ├── middleware/        # JWT auth middleware
│   ├── models/            # Mongoose schemas
│   ├── routes/            # API endpoints
│   ├── .env.example       # Environment variables template
│   └── server.js          # Entry point
│
└── frontend/
    ├── src/
    │   ├── components/    # Reusable UI components
    │   ├── context/       # Global state (Auth, Cart)
    │   ├── pages/         # Route-level components
    │   └── utils/         # Axios instance
    └── vite.config.js
```

---

## ⚙️ Local Setup

### Step 1 — Clone and Install

```bash
# Backend
cd bookstore/backend
npm install

# Frontend
cd ../frontend
npm install
```

### Step 2 — Configure Backend Environment

```bash
cd backend
cp .env.example .env
```

Edit `.env` and fill in:
```
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/bookstore
JWT_SECRET=any_long_random_string_here
PORT=5000
```

> **MongoDB Atlas (free):** Go to mongodb.com/atlas → Create free cluster → Get connection string

### Step 3 — Create an Admin User

After signup via the UI, manually update user role in MongoDB Atlas:
- Go to Atlas → Browse Collections → users → find your user → edit `role` to `"admin"`

### Step 4 — Run the App

```bash
# Terminal 1 — Backend
cd backend
npm run dev     # starts on http://localhost:5000

# Terminal 2 — Frontend
cd frontend
npm run dev     # starts on http://localhost:3000
```

Open **http://localhost:3000** in your browser.

---

## 🔌 API Endpoints

| Method | Endpoint              | Access  | Description        |
|--------|-----------------------|---------|--------------------|
| POST   | /api/auth/signup      | Public  | Register           |
| POST   | /api/auth/login       | Public  | Login              |
| GET    | /api/auth/me          | User    | Get profile        |
| GET    | /api/books            | Public  | List/search books  |
| GET    | /api/books/:id        | Public  | Single book        |
| POST   | /api/books            | Admin   | Create book        |
| PUT    | /api/books/:id        | Admin   | Update book        |
| DELETE | /api/books/:id        | Admin   | Delete book        |
| GET    | /api/cart             | User    | View cart          |
| POST   | /api/cart/add         | User    | Add to cart        |
| DELETE | /api/cart/remove/:id  | User    | Remove from cart   |
| DELETE | /api/cart/clear       | User    | Clear cart         |

---

## 🚀 Deployment Guide

### Deploy Backend → Render (Free)

1. Push code to GitHub
2. Go to **render.com** → New → Web Service
3. Connect your GitHub repo
4. Set these:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
5. Add Environment Variables (same as your `.env` file):
   - `MONGO_URI` → your MongoDB Atlas connection string
   - `JWT_SECRET` → your secret key
   - `PORT` → `5000`
6. Click **Deploy** — Render gives you a URL like `https://bookstore-api.onrender.com`

---

### Deploy Frontend → Vercel (Free)

1. Go to **vercel.com** → New Project → Import from GitHub
2. Set **Root Directory** to `frontend`
3. Add Environment Variable:
   - `VITE_API_URL` → your Render backend URL (e.g. `https://bookstore-api.onrender.com/api`)
4. Update `frontend/src/utils/api.js` — change `baseURL`:
   ```js
   baseURL: import.meta.env.VITE_API_URL || "/api"
   ```
5. Also update `vite.config.js` — the proxy only works in dev. For production, Vercel uses the env var above.
6. Click **Deploy** — Vercel gives you a URL like `https://bookstore.vercel.app`

---

### MongoDB Atlas (Database)

1. Go to **mongodb.com/atlas** → Create free M0 cluster
2. Create a database user with username/password
3. Whitelist all IPs: `0.0.0.0/0` (for Render to connect)
4. Get connection string: Clusters → Connect → Drivers → Copy the URI
5. Replace `<password>` in the URI with your DB user's password

---

## ✅ Features

- [x] JWT Authentication (signup, login, logout)
- [x] Role-based access (user / admin)
- [x] Browse, search, filter, and sort books
- [x] Shopping cart (add, remove, clear)
- [x] Admin dashboard with full CRUD
- [x] Protected routes
- [x] Responsive Tailwind CSS UI
- [x] ES Modules (`import`/`export`) throughout

---

*Built by Mohipal Kumar — MNNIT Allahabad*
