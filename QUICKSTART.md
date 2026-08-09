# Quick Start Guide

## Overview
This is a complete full-stack health products e-commerce application with React frontend and Express.js backend.

## Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

## Quick Setup (5 minutes)

### 1. Start MongoDB
```bash
# If using local MongoDB
mongod

# Or update MONGODB_URI in server/.env for MongoDB Atlas
```

### 2. Terminal 1 - Start Backend
```bash
cd server
npm install
npm run seed    # Seed sample data
npm run dev     # Starts on http://localhost:5000
```

### 3. Terminal 2 - Start Frontend
```bash
cd client
npm install
npm run dev     # Starts on http://localhost:5173
```

### 4. Access Application
- **App:** http://localhost:5173
- **API:** http://localhost:5000/api
- **Admin Login:** admin@healthstore.com / admin123

## File Structure

### Backend (Express + MongoDB)
```
server/src/
├── index.js              # Entry point
├── config/db.js          # MongoDB connection
├── middleware/
│   ├── auth.js          # JWT authentication
│   └── errorHandler.js  # Error handling
├── models/              # Mongoose schemas
│   ├── User.js
│   ├── Product.js
│   ├── Category.js
│   └── Order.js
├── controllers/         # Request handlers
├── routes/             # API routes
├── utils/              # Helpers
└── scripts/seed.js     # Seed data
```

### Frontend (React + Redux)
```
client/src/
├── main.tsx             # Entry point
├── components/          # Reusable components
├── pages/              # Page components
├── store/              # Redux store
│   ├── index.ts
│   ├── hooks.ts
│   └── slices/
├── services/api.ts     # API client
├── routes/             # Route config
└── types/              # TypeScript types
```

## Key Features

✅ **Authentication** - JWT-based user auth  
✅ **Products** - Browse, search, filter  
✅ **Cart** - Add/remove items, persist  
✅ **Checkout** - Shipping info, order creation  
✅ **Admin** - Product/category management, order tracking  
✅ **Responsive** - Mobile-friendly design  

## Common Tasks

### Add a New Product (Admin)
1. Login as admin@healthstore.com / admin123
2. Go to Admin Dashboard → Products
3. Click "Add Product"
4. Fill details and submit

### Create a New User
1. Go to Register page
2. Enter name, email, password
3. Auto-login after registration

### View Orders
- **Customer:** Profile → Order History
- **Admin:** Admin Dashboard → Orders

## Environment Setup

### Server (.env)
Already configured for local development.

For MongoDB Atlas:
```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/health-store
```

### Client
API URL already configured in `.env`

## Troubleshooting

**Can't connect to backend?**
- Ensure `npm run dev` is running on port 5000
- Check VITE_API_URL in client/.env

**MongoDB connection fails?**
- Run `mongod` or update MONGODB_URI to Atlas

**Admin credentials not working?**
- Run `npm run seed` in server directory

**Port already in use?**
- Backend: Set PORT in server/.env
- Frontend: Kill process on 5173 or run `npm run dev -- --port 3000`

## Project Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Redux, Vite |
| Backend | Express.js, JavaScript, MongoDB |
| Database | MongoDB + Mongoose ODM |
| Auth | JWT + bcryptjs |
| Styling | CSS Modules |

## Next Steps

1. Customize product categories and data
2. Add payment gateway (Stripe/Razorpay)
3. Configure email notifications
4. Deploy to production (Vercel/Heroku)

---
**Happy coding! 🚀**
