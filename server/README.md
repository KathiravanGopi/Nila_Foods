# Nila Foods API

## Setup

1. Copy `.env.example` to `.env` and set `JWT_SECRET`.
2. Start local MongoDB, then run `npm run seed` (optional sample data).
3. Run `npm run dev`. The API is served at `http://localhost:5000/api`.

Set `MONGO_URI` to an Atlas connection string when deploying; no source change is required.

## Core endpoints

| Method | Endpoint | Auth | Purpose |
| --- | --- | --- | --- |
| POST | `/auth/register`, `/auth/login` | Public | Customer account access |
| GET | `/products` | Public | Search, filters, sort, pagination |
| GET | `/products/featured` | Public | Featured storefront products |
| POST/PUT/DELETE | `/products` | Admin | Product management |
| GET/POST/PATCH/DELETE | `/cart` | Customer | Persistent cart (`/cart/items`) |
| GET/POST/PUT/DELETE | `/addresses` | Customer | Saved addresses |
| GET/POST | `/orders`, `/orders/my` | Customer | Create and view orders |
| GET | `/admin/dashboard` | Admin | Store metrics |
| POST | `/uploads/images` | Admin | Cloudinary image upload (`images` multipart field) |

`GET /products` accepts `search`, `category`, `productType`, `minPrice`, `maxPrice`, `inStock`, `featured`, `sort` (`price_asc`, `price_desc`, `newest`, `oldest`, `rating`), `page`, and `limit`.

Example request:

```bash
curl "http://localhost:5000/api/products?search=amla&inStock=true&page=1&limit=12"
```

Errors use `{ "success": false, "message": "..." }`. New module endpoints return `{ "success": true, "data": ... }` where an envelope is useful; the legacy product/auth response shapes remain compatible with the existing React client.
