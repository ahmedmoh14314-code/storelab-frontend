# StoreLab Frontend Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** UI-only StoreLab storefront + admin panel in React with Mantine.

**Architecture:** Vite SPA, React Router with three layouts (Store, Auth, Admin). Static sample data in `src/data/`; cart in a client-side React context. No API code.

**Tech Stack:** React 19, Vite, JavaScript, @mantine/core|hooks|form|notifications (v8), react-router-dom v7, @tabler/icons-react.

**Spec:** `docs/specs/2026-11-30-storelab-frontend-design.md`

## Global Constraints
- No raw hand-written CSS files beyond Mantine's required imports; no Tailwind.
- No fetch/axios, no API services, no mock backend.
- JavaScript only (no TypeScript).
- Every page responsive (mobile / tablet / desktop) via Mantine Grid/SimpleGrid breakpoints and `visibleFrom`/`hiddenFrom`.

## Review Focus
- Empty cart → Cart and Checkout show an empty state with link back to Products, not a broken table.
- Unknown product id in URL → "Product not found" state.
- Out-of-stock product → add-to-cart disabled, badge shows "Out of stock"; quantity cannot exceed stock.
- Category filter with zero matches → empty state.
- Unknown route → 404 page.

Verification for each task: `npm run build` succeeds with no errors, and the pages render in `npm run dev` at 375px and 1280px widths with no console errors.

---

### Task 1: Scaffold, theme, router, layouts
**Files:** `package.json`, `index.html`, `src/main.jsx`, `src/App.jsx` (routes), `src/theme.js`, `src/layouts/{StoreLayout,AuthLayout,AdminLayout}.jsx`, `src/pages/NotFound.jsx`
- [ ] Create Vite React (JS) project in place; install deps listed in Tech Stack.
- [ ] `theme.js`: Inter font, one primary color, radius md.
- [ ] StoreLayout: header (logo, nav, search, cart icon w/ count, user menu, mobile Burger→Drawer) + footer. AdminLayout: Mantine AppShell with sidebar navbar collapsible on mobile. AuthLayout: centered card with brand panel on desktop.
- [ ] Verify build.

### Task 2: Data + cart context + shared components
**Files:** `src/data/{products,categories,orders}.js`, `src/context/CartContext.jsx`, `src/components/{ProductCard,PriceText,StockBadge,OrderStatusBadge,PageHeader,EmptyState,QuantityInput}.jsx`
**Produces:** `useCart()` → `{ items, addItem(product, qty), updateQty(id, qty), removeItem(id), clear(), count, subtotal }`; `formatPrice(n)` in `src/utils/format.js`.
- [ ] Implement; verify build.

### Task 3: Store pages
**Files:** `src/pages/store/{Home,Products,ProductDetails,Cart,Checkout,Orders,OrderDetails}.jsx`
- [ ] Home: hero, category tiles, featured products, value props strip.
- [ ] Products: category SegmentedControl/Chips + sort + grid. ProductDetails: image, price, stock, qty, add to cart. Cart: items, qty, remove, totals. Checkout: shipping form + summary. Orders: table/cards + OrderDetails.
- [ ] Verify Review Focus cases 1–4.

### Task 4: Auth pages
**Files:** `src/pages/auth/{Login,Register,ForgotPassword,ResetPassword}.jsx` — Mantine `useForm` with client-side validation only, submit does nothing but show a notification.

### Task 5: Admin pages
**Files:** `src/pages/admin/{Dashboard,Products,ProductForm,Categories,Orders}.jsx`
- [ ] Dashboard: stat cards, low-stock list, recent orders. Products: searchable table + add/edit via ProductForm (route `/admin/products/new`, `/admin/products/:id/edit`) with categories MultiSelect. Categories: list + create modal + per-category product count / manage products modal. Orders: table with status Select and detail drawer.
- [ ] Final verify: build, all routes render, README with run instructions + where to plug API.
