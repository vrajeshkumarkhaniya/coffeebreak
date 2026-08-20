# ☕ Coffee Break — Full-Stack MERN Application (Hinglish & English Guide)

A professional, full-stack MERN coffee shop web application built with **React**, **Vite**, **Node.js**, **Express.js**, and **MongoDB Atlas**, styled with a custom dark-brown and gold luxury design system.

---

## 🇮🇳 Project Overview (Hinglish Me)

Yeh ek complete **Full-Stack MERN** (MongoDB, Express, React, Node.js) Coffee Shop web application hai. Isme production-ready **Authentication System**, **JWT Token Security**, **bcrypt Password Hashing**, **Protected Routes**, aur **Role-Based Admin Access** implemented hai.

### 🌟 Main Features (Khasiyat):
1. **User Registration & Login**:
   - Naya account banayein Name, Email, Phone aur Password ke sath (`/register`).
   - Secure login karein JWT Token aur bcrypt password comparison ke sath (`/login`).
   - Browser refresh karne par `localStorage` token (`cb_token`) se persistent login automatic chalta hai.
   - Logout karne par session cleanly clear ho jata hai.
2. **Protected Routes (Surakshit Pages)**:
   - `/dashboard` — Customer Portal with quick stats, order shortcuts aur user actions.
   - `/profile` — Personal info update (Name, Email, Phone) aur Password change feature.
   - `/my-orders` — User ke coffee order receipts aur live tracking timeline (`Pending` ➔ `Confirmed` ➔ `Preparing` ➔ `Out for Delivery` ➔ `Delivered`).
3. **Role-Based Admin Access**:
   - `/admin` — Admin Dashboard jaha sales stats, total orders, product inventory aur coupons manage hote hain. Sirf `admin` role wale users isko access kar sakte hain. Normal user access karne ki koshish karega toh luxury `403 - Access Denied` screen dikhegi.
4. **Backend Security**:
   - Sensitive endpoints ko protect karne ke liye `protect` (JWT Verification) aur `admin` (Role Check) middleware.
   - Passwords humesha bcrypt se hash hoke Mongoose DB me save hote hain aur API responses se safe tareeqe se strip ho jate hain.

---

## 🛠️ Tech Stack & Architecture

- **Frontend**: React 19, Vite 8, Tailwind CSS v4, GSAP Animations, Lucide React Icons, React Router DOM, Axios.
- **Backend**: Node.js, Express.js, Mongoose, JWT (JSON Web Tokens), bcryptjs, Helmet, CORS, Express Rate Limit, Multer.
- **Database**: MongoDB Atlas (`coffee_break_db`).

---

## 📁 Project Structure

```
c:\firstpr\
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB Atlas connection handler
│   ├── controllers/              # Auth, Products, Cart, Wishlist, Orders, Admin, etc.
│   ├── middleware/               # JWT Protect, Admin Auth, Validation, Errors
│   ├── models/                   # Mongoose Schemas (User, Product, Cart, Order, etc.)
│   ├── routes/                   # RESTful API route definitions
│   ├── seeds/
│   │   └── seedProducts.js       # Database seeding script (npm run seed)
│   ├── utils/                    # JWT token generator & response helpers
│   ├── .env                      # Local environment secrets
│   ├── package.json              # Backend dependencies
│   └── server.js                 # Express application entry point
│
├── src/
│   ├── components/               # Navbar, Hero, ProtectedRoute, AdminRoute, AuthModal, CartDrawer, etc.
│   ├── context/                  # AuthContext, CartContext, WishlistContext
│   ├── pages/                    # Home, Login, Register, Profile, Dashboard, MyOrders, AdminDashboard
│   ├── services/                 # Centralized Axios API services (api.js, authService.js, etc.)
│   ├── App.jsx                   # React Router DOM configuration
│   └── main.jsx                  # React entry point
│
├── public/                       # High-resolution coffee product image assets
└── package.json                  # Root dependencies
```

---

## ⚙️ Environment Variables Setup

Apne project ke `backend/.env` file me yeh variables rakhein:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/coffee_break_db?retryWrites=true&w=majority
JWT_SECRET=coffee_break_jwt_super_secret_key_2026_luxury_brand
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
ADMIN_NAME=Coffee Admin
ADMIN_EMAIL=admin@coffeebreak.com
ADMIN_PASSWORD=AdminPass123!
```

---

## 🚀 Setup & Run Instructions (Kaise Chalayein)

### 1. Install Dependencies
```bash
# Root directory me Frontend dependencies install karein
npm install

# Backend folder me jayein aur backend dependencies install karein
cd backend
npm install
```

### 2. Database Seed Karein
Categories, sample coffee products, discount coupons, aur default admin account MongoDB me add karne ke liye:
```bash
cd backend
npm run seed
```

### 3. Backend Server Start Karein (Port 5000)
```bash
cd backend
npm run dev
```

### 4. Frontend Client Start Karein (Port 5173)
```bash
# Root directory me
npm run dev
```

---

## 🔑 Default Logins (Initial Accounts)

- **Admin Account**:
  - Email: `admin@coffeebreak.com`
  - Password: `AdminPass123!`
- **Sample User Account**:
  - Email: `john@example.com`
  - Password: `UserPass123!`
- **Available Discount Coupons**:
  - `WELCOME10` (10% OFF)
  - `COFFEEBREAK20` (20% OFF)
  - `FIRSTFIVE` ($5.00 Flat OFF)

---

## 🛣️ Route Access Table

| Route | Access Level | Details (Hinglish) |
|---|---|---|
| `/` | Public | Home Page (Hero, Menu, Story, Offers, Reviews, Contact, Cart) |
| `/login` | Public | Standalone Sign In Page |
| `/register` | Public | Standalone Sign Up Page |
| `/dashboard` | Protected (User) | Customer Portal with account overview & quick actions |
| `/profile` | Protected (User) | Personal details update & password change |
| `/my-orders` | Protected (User) | Order history & live delivery tracking timeline |
| `/admin` | Protected (Admin Only) | Admin Dashboard (Sales stats, orders, products & coupons management) |

---

## 📚 API Endpoints Summary

### Authentication (`/api/auth`)
- `POST /api/auth/register` — Naya user register karein.
- `POST /api/auth/login` — Existing user login karein aur JWT token receive karein.
- `GET /api/auth/me` — Currently logged-in user ka profile fetch karein (JWT Protected).
- `POST /api/auth/logout` — User session logout karein.
- `PUT /api/auth/profile` — User details update karein.
- `PUT /api/auth/change-password` — User password change karein.

### Products (`/api/products`)
- `GET /api/products` — Filterable & searchable product list fetch karein.
- `POST /api/products` — New product add karein (Admin only).

### Orders (`/api/orders`)
- `POST /api/orders` — New coffee order place karein.
- `GET /api/orders/my-orders` — User order history fetch karein (Protected).
- `GET /api/orders` — All orders list fetch karein (Admin only).
- `PUT /api/orders/:id/status` — Order status update karein (`Pending`, `Confirmed`, `Preparing`, `Out for Delivery`, `Delivered`) (Admin only).

### Admin (`/api/admin`)
- `GET /api/admin/stats` — Overall revenue, order count, total users, low stock items analytics (Admin only).

---

## 🎨 Theme & Styling System

- **Primary Dark Roast**: `#130907`
- **Dark Velvet Espresso**: `#1c0f0d`
- **Golden Crema Accent**: `#c8a27b`
- **Warm Foam White**: `#f7f4ef`
- **Steamed Milk Muted**: `#e5dfd5`
