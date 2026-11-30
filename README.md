# StoreLab — Frontend

React storefront and admin panel for the **[StoreLab API](https://github.com/ahmedmoh14314-code/storelab-api)** (Laravel 13).
This app has no data of its own: every product, category, cart, order and account comes from `storelab-api`,
so the API must be running for the site to work.

![Home page](docs/screenshots/home.png)

## Tech Stack

React 19 · Vite · Mantine UI · React Router · Tabler Icons

## Run it locally

You need **PHP 8.3+ with Composer** and **Node.js 20+**.

### 1. Start the API (`storelab-api`)

```bash
git clone https://github.com/ahmedmoh14314-code/storelab-api.git
cd storelab-api
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed      # creates the tables and loads the demo store
php artisan storage:link        # makes product images reachable
php artisan serve               # http://127.0.0.1:8000
```

### 2. Start the frontend (this repo)

In a second terminal:

```bash
git clone https://github.com/ahmedmoh14314-code/storelab-frontend.git
cd storelab-frontend
npm install
npm run dev                     # http://localhost:5173
```

The app talks to `http://127.0.0.1:8000/api` by default. To use another address,
copy `.env.example` to `.env` and change `VITE_API_URL`.

### 3. Sign in

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@storelab.test` | `password` |
| Customer | `customer@storelab.test` | `password` |

You can also register a new customer account from the site.

## Features

**Store**
- Home page, product catalog with category filter, search and sorting, and product details.
- Server-side shopping cart, checkout (cash on delivery) and order history.
- Sign in, register, forgot password and reset password.

**Admin** (accounts with `role = admin`)
- Dashboard with revenue, orders, stock and low-stock alerts.
- Create and edit products with image upload.
- Create categories and assign products to them.
- Move orders through their status: pending → processing → shipped → delivered.

## Screenshots

| Catalog | Product |
| --- | --- |
| ![Products](docs/screenshots/products.png) | ![Product details](docs/screenshots/product-details.png) |
| **Sign in** | **Admin dashboard** |
| ![Sign in](docs/screenshots/login.png) | ![Admin dashboard](docs/screenshots/admin-dashboard.png) |
| **Admin products** | |
| ![Admin products](docs/screenshots/admin-products.png) | |

## Project structure

```
src/
  services/       API calls (api.js = fetch wrapper + token, catalog, auth, orders)
  context/        AuthContext (Sanctum token, current user), CartContext (server cart)
  hooks/          useApi — loading / error / reload for any API call
  components/     Reusable UI + RouteGuards (RequireAuth, RequireAdmin, GuestOnly)
  layouts/        StoreLayout, AuthLayout, AdminLayout
  pages/store/    Home, Products, ProductDetails, Cart, Checkout, Orders, OrderDetails
  pages/auth/     Login, Register, ForgotPassword, ResetPassword
  pages/admin/    Dashboard, Products, ProductForm, Categories, Orders
```

## Notes

- Auth uses Sanctum Bearer tokens stored in `localStorage`.
- The API has no shipping fee and no online payment, so the order total equals the items subtotal.
- Order status can only move forward one step at a time.
- The API returns active products only, so a product switched to inactive disappears from the lists.
- `php artisan serve` handles one request at a time, so pages can load a little slowly in development.
