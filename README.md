# Nila Foods

A full-stack e-commerce platform for selling natural health products (powders, oils, supplements). Built with React, Express.js, and MongoDB.

## Tech Stack

- **Frontend:** React 18, TypeScript, Redux Toolkit, React Router v6, Vite, CSS Modules
- **Backend:** Express.js (JavaScript), MongoDB with Mongoose, JWT Authentication
- **Database:** MongoDB (local or MongoDB Atlas)
- **Authentication:** JWT with bcryptjs password hashing

## Project Structure

```
health-store/
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   │   ├── auth/         # Login & Register forms
│   │   │   ├── cart/         # Cart components
│   │   │   ├── checkout/     # Checkout flow
│   │   │   ├── common/       # Buttons, inputs, modals
│   │   │   ├── layout/       # Header, Footer, Sidebar
│   │   │   └── product/      # Product display
│   │   ├── pages/            # Page components
│   │   ├── store/            # Redux store
│   │   │   └── slices/       # Redux slices
│   │   ├── hooks/            # Custom React hooks
│   │   ├── services/         # API client
│   │   ├── routes/           # Route definitions
│   │   └── types/            # TypeScript types
│   ├── package.json
│   └── vite.config.ts
│
├── server/                    # Express API (JavaScript)
│   ├── src/
│   │   ├── config/           # Database configuration
│   │   ├── controllers/      # Request handlers
│   │   ├── middleware/       # Auth, error handling
│   │   ├── models/           # Mongoose schemas
│   │   ├── routes/           # API routes
│   │   ├── utils/            # Helpers
│   │   ├── scripts/          # Seed data
│   │   └── index.js          # Entry point
│   ├── package.json
│   └── .env                  # Environment variables
│
└── README.md                 # This file
```

## Getting Started

### Prerequisites

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **MongoDB** (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) free tier)
- **npm** or **yarn** package manager

### Installation & Setup

#### 1. Clone and Navigate
```bash
cd health-store
```

#### 2. Backend Setup

```bash
cd server

# Install dependencies
npm install

# The .env file is already configured for local development
# For production, update:
# - MONGODB_URI (if using MongoDB Atlas)
# - JWT_SECRET (change to a strong random string)
# - NODE_ENV=production

# Seed database with sample data
npm run seed

# Start development server
npm run dev
```

Server runs at **`http://localhost:5000`**

#### 3. Frontend Setup

```bash
cd ../client

# Install dependencies
npm install

# Start development server with hot reload
npm run dev
```

App runs at **`http://localhost:5173`**

#### 4. Access the Application

- **Homepage:** http://localhost:5173
- **API Health Check:** http://localhost:5000/api/health
- **Admin Login:** Use email `admin@healthstore.com` and password `admin123` (created by seed)

## API Endpoints

### Authentication
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | ❌ | Register new user |
| POST | `/api/auth/login` | ❌ | Login (returns JWT) |
| GET | `/api/auth/me` | ✅ | Get current user profile |
| PUT | `/api/auth/profile` | ✅ | Update profile |

### Products
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/products` | ❌ | List all active products (paginated) |
| GET | `/api/products/slug/:slug` | ❌ | Get product by slug |
| GET | `/api/products/:id` | ❌ | Get product by ID |
| GET | `/api/products/admin/all` | ✅ Admin | List all products (admin) |
| POST | `/api/products` | ✅ Admin | Create product |
| PUT | `/api/products/:id` | ✅ Admin | Update product |
| DELETE | `/api/products/:id` | ✅ Admin | Delete product |

### Categories
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/categories` | ❌ | List all categories |
| GET | `/api/categories/:slug` | ❌ | Get category by slug |
| POST | `/api/categories` | ✅ Admin | Create category |
| PUT | `/api/categories/:id` | ✅ Admin | Update category |
| DELETE | `/api/categories/:id` | ✅ Admin | Delete category |

### Orders
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/orders` | ✅ | Create order |
| GET | `/api/orders/my` | ✅ | Get user's orders |
| GET | `/api/orders/:id` | ✅ | Get order details |
| GET | `/api/orders/admin/all` | ✅ Admin | Get all orders (admin) |
| PUT | `/api/orders/:id/status` | ✅ Admin | Update order status (admin) |

### Utilities
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |

## Redux Store Structure

```
store {
  auth: {
    user: User | null
    token: string | null
    isLoading: boolean
    error: string | null
  }
  
  cart: {
    items: CartItem[]
    total: number
    itemCount: number
  }
  
  products: {
    items: Product[]
    selected: Product | null
    page: number
    pages: number
    total: number
    isLoading: boolean
    error: string | null
  }
  
  categories: {
    items: Category[]
    isLoading: boolean
    error: string | null
  }
  
  orders: {
    items: Order[]
    selected: Order | null
    isLoading: boolean
    error: string | null
  }
  
  ui: {
    modals: { [key: string]: boolean }
    sidebar: { isOpen: boolean }
    toasts: Toast[]
  }
}
```

## Features

### User Features
- ✅ User registration and login with JWT authentication
- ✅ Browse products by category
- ✅ Search and filter products
- ✅ Product details with images
- ✅ Shopping cart management
- ✅ Checkout process
- ✅ Order history and tracking
- ✅ User profile management with addresses

### Admin Features
- ✅ Manage products (CRUD operations)
- ✅ Manage categories
- ✅ View all orders
- ✅ Update order status and payment status
- ✅ Admin dashboard

### Security
- ✅ Password hashing with bcryptjs
- ✅ JWT token-based authentication
- ✅ Protected admin routes
- ✅ Role-based access control
- ✅ CORS enabled

## Environment Variables

### Server (.env)
```dotenv
PORT=5000
MONGODB_URI=mongodb://localhost:27017/health-store
JWT_SECRET=your_jwt_secret_change_in_production
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### Client (.env)
```dotenv
VITE_API_URL=http://localhost:5000/api
```

## Available Scripts

### Backend
```bash
cd server

npm run dev          # Start development server with hot reload
npm run start        # Start production server
npm run seed         # Populate database with sample data
```

### Frontend
```bash
cd client

npm run dev          # Start dev server with hot reload
npm run build        # Create production build
npm run preview      # Preview production build locally
```

## Development Notes

### Database Models

- **User** - User accounts with addresses
- **Product** - Products with images, pricing, inventory
- **Category** - Product categories
- **Order** - User orders with items and shipping address

### Authentication Flow

1. User registers/logs in
2. Server validates and creates JWT token
3. Client stores token in Redux
4. Client includes token in Authorization header for protected requests
5. Server middleware validates token

### Error Handling

- Express error handler catches all thrown errors
- API returns consistent error format with status codes
- Client Redux slices handle error states

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally: `mongod`
- Or update `MONGODB_URI` in `.env` to MongoDB Atlas connection string

### Frontend/Backend Connection Issue
- Verify backend is running on port 5000
- Check `VITE_API_URL` in client `.env`
- Ensure CORS is configured correctly

### Authentication Failing
- Clear browser localStorage
- Check JWT_SECRET in `.env` matches during seed and runtime

## Future Enhancements

- Payment gateway integration (Stripe/Razorpay)
- Email notifications
- Product reviews and ratings
- Wishlist functionality
- Advanced search and filters
- Order cancellation
- Refund management

## License

ISC
