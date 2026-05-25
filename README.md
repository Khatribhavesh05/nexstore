# NexStore — Premium Tech & Gadgets Store

A full-stack e-commerce platform built with Next.js 14, Express.js, and MongoDB.

## Tech Stack

**Backend:** Express.js · MongoDB · Mongoose · JWT · bcryptjs  
**Frontend:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Recharts

## Setup

### Prerequisites
- Node.js 18+
- MongoDB running locally on port 27017

### 1. Backend

```bash
cd backend
npm install
npm run seed       # Seeds demo users + 10 products + 4 orders
npm run dev        # Starts server on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev        # Starts app on http://localhost:3000
```

## Demo Accounts

| Role     | Email                      | Password     |
|----------|----------------------------|--------------|
| Customer | customer@nexstore.com      | customer123  |
| Seller 1 | seller1@nexstore.com       | seller123    |
| Seller 2 | seller2@nexstore.com       | seller123    |

## Features

### Customer
- Browse all products with category filters & search
- Add to cart, adjust quantities
- Place orders (cart auto-clears on order)
- View order history with status badges

### Seller
- Dashboard with 4 stat cards (revenue, orders, products, avg order value)
- Sales bar chart, orders line chart, revenue pie chart (Recharts)
- Product management: add, edit, delete
- View all orders containing their products

## API Endpoints

```
POST   /api/auth/signup
POST   /api/auth/login

GET    /api/products              (public, supports ?category=&search=)
POST   /api/products              (seller)
PUT    /api/products/:id          (seller, own products)
DELETE /api/products/:id          (seller, own products)
GET    /api/products/seller       (seller's products)

GET    /api/cart                  (customer)
POST   /api/cart/add              (customer)
DELETE /api/cart/remove/:id       (customer)
DELETE /api/cart/clear            (customer)

POST   /api/orders                (customer, creates order + clears cart)
GET    /api/orders/my             (customer's orders)
GET    /api/orders/seller         (seller's orders)
GET    /api/orders/stats          (seller stats)
```

## Project Structure

```
nexstore/
├── backend/
│   ├── middleware/auth.js
│   ├── models/          (User, Product, Cart, Order)
│   ├── routes/          (auth, products, cart, orders)
│   ├── seed.js
│   └── server.js
├── frontend/
│   ├── app/             (page.tsx, login, signup, cart, orders, seller)
│   ├── components/
│   │   ├── seller/      (StatsCards, charts, ProductListTable, AddProductForm)
│   │   └── ...          (Navbar, HeroSection, ProductGrid, etc.)
│   ├── context/AuthContext.tsx
│   └── lib/             (api.ts, utils.ts)
└── README.md
```
