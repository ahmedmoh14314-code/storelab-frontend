# StoreLab — Frontend

UI for the StoreLab store (React + Vite + Mantine). The UI only: no API calls yet.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Structure

```
src/
  layouts/        StoreLayout, AuthLayout, AdminLayout
  pages/store/    Home, Products, ProductDetails, Cart, Checkout, Orders, OrderDetails
  pages/auth/     Login, Register, ForgotPassword, ResetPassword
  pages/admin/    Dashboard, Products, ProductForm, Categories, Orders
  components/     Reusable UI (ProductCard, badges, summaries, ...)
  context/        CartContext (client-side cart state)
  data/           Static sample data (replace with API data)
  utils/          Formatting helpers
  theme.js        Mantine theme (colors, fonts, defaults)
```

## Connecting the Laravel API later

- Replace imports from `src/data/*` with data fetched from the API.
- Each form has a `handleSubmit` marked `// UI only` — that's where the request goes.
- `CartContext` holds cart logic in one place; swap its functions for API calls.
