# StoreLab Frontend — Design (approved 2026-11-30)

## Intent
UI-only React frontend for StoreLab (single-vendor store, Laravel 13 REST backend). Learning/portfolio project; owner will wire the API later. Small, clean, maintainable.

## Goals
- Customer: Home, Products (category filter), Product Details, Cart, Checkout, My Orders (+ order details), Login, Register, Forgot Password, Reset Password.
- Admin: Dashboard, Products (list/add/edit), Categories (list/create, product-category associations), Orders (list + status change).
- Responsive (mobile/tablet/desktop), polished real-store look.

## Non-goals / anti-goals
- No API calls, auth requests, or mock backend services.
- No raw hand-written CSS, no Tailwind. No heavy animations or complex dashboards.

## Approaches
1. **Mantine** (chosen) — complete component library, no Tailwind, minimal custom styling.
2. shadcn/ui + Tailwind — rejected: user does not want Tailwind.
3. MUI / Ant Design — rejected: heavier, admin-panel look over storefront polish.

## Decisions
- React + Vite + JavaScript, Mantine v7+ (core, hooks, notifications, form), React Router, Tabler Icons.
- Static sample data in `src/data/` purely for display; replaced by API later.
- Cart state in a small React context (client-side only) so cart UI is interactive.
- Structure: `layouts/`, `pages/{store,auth,admin}`, `components/`, `data/`, `context/`, `theme.js`.

## Left to builder
Exact palette, copy, sample product content, component breakdown.
