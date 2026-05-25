<div align="center">

<img src="https://img.shields.io/badge/NexStore-Premium%20Tech%20%26%20Gadgets-000000?style=for-the-badge&logo=lightning&logoColor=white" alt="NexStore" />

<br />
<br />

![Next.js](https://img.shields.io/badge/Next.js_14-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

<br />

![GitHub repo size](https://img.shields.io/github/repo-size/Khatribhavesh05/nexstore?style=flat-square&color=000)
![GitHub last commit](https://img.shields.io/github/last-commit/Khatribhavesh05/nexstore?style=flat-square&color=000)
![GitHub stars](https://img.shields.io/github/stars/Khatribhavesh05/nexstore?style=flat-square&color=000)
![License](https://img.shields.io/badge/license-MIT-000?style=flat-square)

<br />

> **A full-stack premium tech & gadgets e-commerce platform with dual portals for customers and sellers, real-time stock management, and an analytics dashboard.**

<br />

![NexStore Preview](https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80)

</div>

---

## ✦ Overview

**NexStore** is a production-ready e-commerce platform built for the modern web. It features a complete customer shopping experience alongside a powerful seller dashboard with real-time analytics — all powered by a decoupled Express.js backend and a Next.js 14 frontend.

---

## ⚡ Features

### 🛍️ Customer Portal
- Browse products with **category filters** and **live search**
- **Add to cart**, adjust quantities, remove items
- Cart displayed in **table format** with order summary
- **Place orders** — cart auto-clears on checkout
- View **order history** with Pending / Shipped / Delivered status badges

### 🏪 Seller Portal
- **Dashboard** with 4 stat cards — Total Revenue, Orders, Products, Avg Order Value
- **Recharts** visualizations — Bar chart, Line chart, Pie chart
- Full **product CRUD** — add, edit, delete listings
- View all **orders containing your products**
- Real-time **stock auto-deduction** on every customer order

### 🔐 Auth
- JWT-based authentication (signup / login)
- Role-based access — `customer` vs `seller`
- Protected routes with middleware
- Passwords hashed with **bcryptjs**

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS |
| Backend | Express.js, Node.js |
| Database | MongoDB, Mongoose ODM |
| Auth | JWT (jsonwebtoken), bcryptjs |
| Charts | Recharts |
| HTTP Client | Axios |

---

## 📁 Project Structure

```
nexstore/
├── backend/
│   ├── middleware/
│   │   └── auth.js              ← JWT protect + requireSeller
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── cart.js
│   │   └── orders.js
│   ├── seed.js                  ← Demo data seeder
│   └── server.js
│
├── frontend/
│   ├── app/
│   │   ├── page.tsx             ← Homepage
│   │   ├── login/page.tsx
│   │   ├── signup/page.tsx
│   │   ├── cart/page.tsx
│   │   ├── orders/page.tsx
│   │   └── seller/page.tsx
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── ProductCard.tsx
│   │   ├── CartTable.tsx
│   │   ├── CartRow.tsx
│   │   ├── Footer.tsx
│   │   └── seller/
│   │       ├── StatsCards.tsx
│   │       ├── SalesBarChart.tsx
│   │       ├── OrdersLineChart.tsx
│   │       ├── TopProductsPieChart.tsx
│   │       ├── ProductListTable.tsx
│   │       └── AddProductForm.tsx
│   ├── context/
│   │   └── AuthContext.tsx      ← Global auth state
│   └── lib/
│       └── api.ts               ← Axios instance + JWT interceptor
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)

### 1. Clone the repo
```bash
git clone https://github.com/Khatribhavesh05/nexstore.git
cd nexstore
```

### 2. Setup Backend
```bash
cd backend
npm install
```

Create `backend/.env`:
```env
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_secret_key
PORT=8000
```

```bash
npm run seed    # Seeds 2 sellers, 1 customer, 10 products, 4 orders
npm run dev     # Starts on http://localhost:8000
```

### 3. Setup Frontend
```bash
cd frontend
npm install
```

Create `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

```bash
npm run dev     # Starts on http://localhost:3000
```

---

## 🔑 Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| 👤 Customer | customer@nexstore.com | customer123 |
| 🏪 Seller 1 | seller1@nexstore.com | seller123 |
| 🏪 Seller 2 | seller2@nexstore.com | seller123 |

---

## 📡 API Reference

```
POST   /api/auth/signup
POST   /api/auth/login

GET    /api/products                  public — supports ?category= &search=
POST   /api/products                  seller only
PUT    /api/products/:id              seller — own products only
DELETE /api/products/:id              seller — own products only
GET    /api/products/seller           seller's own listings

GET    /api/cart                      authenticated
POST   /api/cart/add                  body: { productId, qty }
DELETE /api/cart/remove/:id
DELETE /api/cart/clear

POST   /api/orders                    creates order + clears cart + deducts stock
GET    /api/orders/my                 customer's order history
GET    /api/orders/seller             orders with seller's products
GET    /api/orders/stats              seller analytics
```

---

## 🎯 Key Architecture Decisions

**Why Express instead of Next.js API routes?**
The project requirement mandated a separate Express.js backend — decoupled from the frontend for scalability and clear separation of concerns.

**Why JWT instead of NextAuth?**
NextAuth.js is tightly coupled to Next.js server infrastructure. Since the backend is a standalone Express server, JWT is the correct stateless authentication approach for cross-service auth.

**Why Render for backend deployment?**
Vercel is serverless — Express needs a persistent server with a live MongoDB connection. Render provides exactly that with a free tier.

---

## 👨‍💻 Author

**Bhavesh Khatri** — B.Tech AI/ML, JIET Jodhpur (2024–2028)

[![GitHub](https://img.shields.io/badge/GitHub-Khatribhavesh05-000?style=flat-square&logo=github)](https://github.com/Khatribhavesh05)

---

<div align="center">
<sub>Built with ⚡ by Bhavesh Khatri</sub>
</div>
