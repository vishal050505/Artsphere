# 🎨 ArtSphere - Modern Online Gallery & Marketplace

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Features](#features)
5. [Setup & Installation](#setup--installation)
6. [Running the Application](#running-the-application)
7. [API Documentation](#api-documentation)
8. [Database Schema](#database-schema)
9. [Components Overview](#components-overview)
10. [Learning Objectives](#learning-objectives)

---

## 🎯 Project Overview

**ArtSphere** is a full-stack MERN (MongoDB, Express, React, Node.js) application that serves as both a **functional art marketplace** and a **comprehensive learning project** for Full Stack Web Development (Course 21CSS301T).

### What is ArtSphere?

An online platform where:
- ✨ Users can browse and explore famous artworks from around the world
- 🛒 Customers can add artworks to their cart and make purchases
- 💳 Secure checkout with multiple payment methods (Credit Card, Debit Card, UPI)
- 📊 Admins can manage artwork inventory and view sales orders
- 👥 User authentication with role-based access (Admin/User)
- 🎓 Learn full-stack development with practical hands-on exercises

---

## 🏗️ Tech Stack

### Frontend (Port 3000/3001)
```
- React 19.2.4         (UI Library)
- TypeScript 5.8       (Type Safety)
- Vite 6.2.0           (Build Tool)
- React Router 7.13    (Client-side Routing)
- CSS 3                (Styling)
```

### Backend (Port 4000)
```
- Node.js              (Runtime)
- Express 5.2.1        (Web Framework)
- MongoDB 7.1.1        (Database)
- CORS 2.8.6           (Cross-Origin Requests)
- @google/genai        (AI Integration)
```

### Development Tools
```
- TypeScript           (Type Checking)
- Concurrently         (Run multiple processes)
- Vite React Plugin    (Fast HMR)
- PostCSS              (CSS Processing)
```

---

## 📁 Project Structure

```
artsphere/
├── App.tsx                          # Main application root component
├── index.tsx                        # React entry point
├── index.html                       # HTML template
├── types.ts                         # TypeScript type definitions
├── constants.tsx                    # App constants
├── vite.config.ts                   # Vite configuration
├── tsconfig.json                    # TypeScript configuration
├── package.json                     # Dependencies & scripts
├── postcss.config.mjs               # PostCSS configuration
│
├── components/                      # React Components
│   ├── Navbar.tsx                  # Navigation bar
│   ├── Gallery.tsx                 # Main gallery display
│   ├── ArtworkCard.tsx             # Individual artwork card
│   ├── Cart.tsx                    # Shopping cart
│   ├── Login.tsx                   # Login page
│   ├── Register.tsx                # Registration page
│   ├── AdminPanel.tsx              # Admin dashboard
│   ├── UserDashboard.tsx           # User profile & orders
│   │
│   └── examples/                   # Lab Exercise Components
│       ├── ExamplesIndex.tsx       # Exercise navigation
│       ├── StatefulCounter.tsx     # Ex 2a: Class Component
│       ├── StatelessDisplay.tsx    # Ex 2b: Functional Component
│       ├── HooksGallery.tsx        # Ex 3a: useState & useEffect
│       └── AdvancedHooks.tsx       # Ex 3b: Advanced Hooks
│
├── services/                        # Business Logic
│   ├── apiService.ts               # API request handler
│   ├── geminiService.ts            # AI service integration
│   └── storageService.ts           # Local storage management
│
├── server/                          # Backend Server
│   └── index.mjs                   # Express server setup
│
├── css/                             # Stylesheets
│   └── index.css                   # Global styles
│
├── docs/                            # Documentation
│   ├── README.md                   # This file
│   ├── START_HERE.md               # Quick start guide
│   ├── LAB_MANUAL.md               # Lab exercise details
│   ├── EXAMPLES_GUIDE.md           # Examples reference
│   └── EXAMPLES_SUMMARY.md         # Summary of examples
│
└── .env.local                      # Environment variables (not in repo)
```

---

## ✨ Features

### 👤 User Features
- ✅ Register with username and password
- ✅ Login with role-based access
- ✅ Browse unlimited artworks
- ✅ View detailed artwork information
- ✅ Add artworks to acquisition list (cart)
- ✅ Checkout with multiple payment methods
- ✅ View order history and details
- ✅ Track purchased artworks

### 🛡️ Admin Features
- ✅ Add new artworks to gallery
- ✅ Edit existing artwork details
- ✅ Delete artworks from inventory
- ✅ Mark artworks as sold/available
- ✅ View all user orders
- ✅ Manage user accounts
- ✅ Monitor sales and inventory

### 🔐 Authentication
- ✅ Secure user registration
- ✅ Password-protected login
- ✅ Role-based authorization (Admin/User)
- ✅ Session management with localStorage
- ✅ Protected routes

### 💳 Payment Methods
- ✅ Credit Card payments
- ✅ Debit Card payments
- ✅ UPI (Unified Payment Interface)

---

## 🚀 Setup & Installation

### Prerequisites
- **Node.js** (v14 or higher)
- **npm** (comes with Node.js)
- **MongoDB** (running on localhost:27017)
- **Gemini API Key** (for AI features)

### Step 1: Clone/Navigate to Project
```bash
cd c:\Users\Vishal\OneDrive\Desktop\artsphere\artsphere
```

### Step 2: Install Dependencies
```bash
npm install
```

This installs:
- Frontend dependencies (React, Vite, etc.)
- Backend dependencies (Express, MongoDB driver, etc.)

### Step 3: Set Environment Variables
Create a `.env.local` file in the root directory:

```env
# API Configuration
API_PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017
MONGODB_DB=artsphere

# Gemini AI Configuration
GEMINI_API_KEY=your_gemini_api_key_here
```

### Step 4: Ensure MongoDB is Running
```bash
# If installed locally, start MongoDB
mongod
```

Or if using MongoDB Atlas (cloud):
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/artsphere
```

---

## 🎮 Running the Application

### Option 1: Run Both Frontend & Backend Together (Recommended)
```bash
npm run dev:full
```
- Frontend: http://localhost:3000 (or 3001 if 3000 is in use)
- Backend: http://localhost:4000
- This uses the `concurrently` package to run both simultaneously

### Option 2: Run Frontend Only
```bash
npm run dev
```
- Starts Vite dev server
- Frontend: http://localhost:3000
- Requires backend to be running separately on port 4000

### Option 3: Run Backend Only
```bash
npm run server
```
- Starts Express API server
- Backend: http://localhost:4000
- Connects to MongoDB

### Option 4: Production Build
```bash
npm run build
```
- Creates optimized production build in `dist/` folder

### Option 5: Preview Production Build
```bash
npm run preview
```
- Serves the production build locally for testing

---

## 📡 API Documentation

### Base URL
```
http://localhost:4000/api
```

### Authentication Endpoints

#### Register User
```
POST /auth/register
Content-Type: application/json

{
  "username": "string",
  "password": "string",
  "role": "user" | "admin"
}

Response: { id, username, role }
```

#### Login User
```
POST /auth/login
Content-Type: application/json

{
  "username": "string",
  "password": "string"
}

Response: { id, username, role }
```

### User Endpoints

#### Get All Users
```
GET /users

Response: [{ id, username, role }, ...]
```

### Artwork Endpoints

#### Get All Artworks
```
GET /artworks

Response: [{
  id: string,
  title: string,
  artist: string,
  description: string,
  category: string,
  price: number,
  imageUrl: string,
  availability: "available" | "sold",
  createdAt: string
}, ...]
```

#### Create Artwork (Admin)
```
POST /artworks
Content-Type: application/json

{
  "title": "string",
  "artist": "string",
  "description": "string",
  "category": "string",
  "price": number,
  "imageUrl": "string",
  "availability": "available"
}

Response: { Complete artwork object }
```

#### Update Artwork (Admin)
```
PUT /artworks/:id
Content-Type: application/json

{ Updated fields }

Response: { Updated artwork object }
```

#### Delete Artwork (Admin)
```
DELETE /artworks/:id

Response: { success: true }
```

### Order Endpoints

#### Get All Orders (Admin)
```
GET /orders

Response: [{ Complete order objects }, ...]
```

#### Get User's Orders
```
GET /orders/user/:userId

Response: [{ Complete order objects }, ...]
```

#### Create Order (Checkout)
```
POST /orders
Content-Type: application/json

{
  "userId": "string",
  "items": [{ id, quantity, price }, ...],
  "totalPrice": number,
  "payment": {
    "method": "credit_card" | "debit_card" | "upi",
    "cardholderName": "string",
    "cardNumber": "string",
    "expiry": "MM/YY",
    "upiId": "string"
  }
}

Response: { Complete order object }
```

---

## 🗄️ Database Schema

### MongoDB Collections

#### Users Collection
```javascript
{
  _id: ObjectId,
  username: String (unique),
  password: String (hashed),
  role: "admin" | "user",
  createdAt: Date
}
```

#### Artworks Collection
```javascript
{
  _id: ObjectId,
  id: String (unique),
  title: String,
  artist: String,
  description: String,
  category: String,
  price: Number,
  imageUrl: String (URL),
  availability: "available" | "sold",
  createdAt: Date
}
```

#### Orders Collection
```javascript
{
  _id: ObjectId,
  orderId: String (unique),
  userId: String,
  items: [{
    id: String,
    title: String,
    artist: String,
    price: Number,
    quantity: Number
  }],
  totalPrice: Number,
  payment: {
    method: "credit_card" | "debit_card" | "upi",
    lastFourDigits: String
  },
  status: "pending" | "completed" | "failed",
  createdAt: Date
}
```

---

## 🧩 Components Overview

### Core Components

#### Navbar.tsx
- **Purpose**: Navigation bar with logo and menu
- **Props**: user (current logged-in user), onLogout (logout handler)
- **Features**: Links to gallery, admin panel, dashboard, login/logout

#### Gallery.tsx
- **Purpose**: Main page showing all artworks
- **Uses**: ArtworkCard component
- **Features**: Grid layout, filter by category, add to cart

#### ArtworkCard.tsx
- **Purpose**: Individual artwork display card
- **Props**: artwork (Artwork object), onAddToCart, isAdmin
- **Features**: Image, title, artist, price, add to cart button, edit/delete (admin)

#### Cart.tsx
- **Purpose**: Shopping cart management
- **Features**: Display cart items, update quantities, proceed to checkout
- **Uses**: apiService for order creation

#### Login.tsx
- **Purpose**: User authentication form
- **Features**: Username/password input, error handling, redirect on success
- **Uses**: apiService.login()

#### Register.tsx
- **Purpose**: New user registration
- **Features**: Role selection (admin/user), form validation
- **Uses**: apiService.register()

#### AdminPanel.tsx
- **Purpose**: Admin management dashboard
- **Features**: Add/edit/delete artworks, view all orders
- **Uses**: apiService for CRUD operations

#### UserDashboard.tsx
- **Purpose**: User profile and order history
- **Features**: Display user info, order details, purchase history
- **Uses**: apiService.getOrdersByUser()

### Example Components (Learning Exercises)

#### StatefulCounter.tsx (Exercise 2a)
- **Concept**: Class Component with State
- **Demonstrates**: Stateful components, lifecycle methods
- **Example**: Counter with increment/decrement buttons

#### StatelessDisplay.tsx (Exercise 2b)
- **Concept**: Functional Component (Stateless)
- **Demonstrates**: Pure components, props-based display
- **Example**: Static data display component

#### HooksGallery.tsx (Exercise 3a)
- **Concept**: React Hooks (useState, useEffect)
- **Demonstrates**: State in functional components, side effects
- **Example**: Gallery that loads data on mount

#### AdvancedHooks.tsx (Exercise 3b)
- **Concept**: Advanced Hooks (useReducer, useContext, custom hooks)
- **Demonstrates**: Complex state management
- **Example**: Form handling, validation

#### ExamplesIndex.tsx
- **Purpose**: Navigation page for all exercise examples
- **Features**: Links to each exercise with descriptions

---

## 🎓 Learning Objectives

This project teaches the following concepts:

### Module 1: React Fundamentals
- ✅ Component structure and JSX
- ✅ Props and State
- ✅ Event handling
- ✅ Conditional rendering

### Module 2: State Management & Styling
- ✅ useState hook for state
- ✅ CSS modules and styling
- ✅ Class vs Functional components
- ✅ Component lifecycle

### Module 3: Client-Side Rendering
- ✅ useEffect for data fetching
- ✅ useEffect cleanup
- ✅ React Router for navigation
- ✅ Client-side data management

### Module 4: Server-Side Development
- ✅ Express.js fundamentals
- ✅ Routing and middleware
- ✅ REST API design
- ✅ CORS and security

### Module 5: Database Management
- ✅ MongoDB collections
- ✅ CRUD operations
- ✅ Database modeling
- ✅ Data validation

---

## 🔄 Data Flow

### User Registration & Login Flow
```
1. User fills registration form
2. Frontend sends POST /auth/register
3. Backend validates and hashes password
4. MongoDB stores user record
5. Backend returns user object
6. Frontend stores in session (localStorage)
7. User redirected to gallery
```

### Browse & Purchase Flow
```
1. Frontend fetches GET /artworks from backend
2. Backend queries MongoDB artworks collection
3. Returns artwork array to frontend
4. React renders Gallery with ArtworkCards
5. User clicks "Add to Cart"
6. Item stored in cart state (localStorage)
7. User proceeds to checkout
8. Frontend sends POST /orders
9. Backend creates order in MongoDB
10. Frontend shows order confirmation
```

### Admin Management Flow
```
1. Admin logs in with admin role
2. Navigates to AdminPanel
3. Can add/edit/delete artworks
4. Frontend sends requests to /artworks endpoints
5. Backend updates MongoDB
6. Gallery automatically refreshes
```

---

## 🛠️ Troubleshooting

### Port 3000 Already in Use
- Vite automatically switches to next available port (3001, 3002, etc.)
- Or kill existing process: `netstat -ano | findstr :3000`

### MongoDB Connection Error
- Ensure MongoDB service is running
- Check MONGODB_URI in .env.local
- Verify MongoDB is listening on port 27017

### API Requests Failing
- Check CORS is enabled in Express
- Verify backend is running on port 4000
- Check browser console for error messages
- Verify API endpoint URLs match

### Hang in Terminal After npm install
- Press Ctrl+C and run again
- Delete node_modules and package-lock.json, then reinstall
- Try `npm install --legacy-peer-deps`

---

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Vite Documentation](https://vitejs.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [REST API Best Practices](https://restfulapi.net)

---

## 📝 License

This project is created for educational purposes as part of the Full Stack Development course (21CSS301T).

---

## 👥 Contributors

**Student**: Vishal
**Course**: 21CSS301T - Full Stack Development
**Institution**: [Your Institution]
**Project**: ArtSphere - Modern Online Gallery & Marketplace

---

**Last Updated**: April 16, 2026
**Version**: 1.0.0
