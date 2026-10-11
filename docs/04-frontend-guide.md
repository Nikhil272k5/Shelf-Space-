# Frontend Guide — ShelfSpace

The ShelfSpace frontend is built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS**, and **TanStack React Query**.

## Directory Structure

```
src/
├── api/            # Axios instance, interceptors, and typed domain API clients
├── components/     # Reusable UI widgets (Header, Sidebar, FilterRow, HeroStrip, BookCard, Stepper)
├── context/        # AuthContext, CartContext, ThemeContext providers
├── features/       # Page views decomposed by business domain
│   ├── auth/       # Login and Registration split-screen view
│   ├── cart/       # Cart view and Checkout address/pricing panels
│   ├── catalogue/  # Grid catalogue with multi-filter sidebar & chips
│   ├── home/       # Landing page with auto-rotating hero and carousels
│   ├── order/      # My Orders, Order detail, and Success confirmation
│   ├── payment/    # Multi-tab payment modal
│   ├── product/    # 3-column product detail page with reviews and author follow
│   ├── wishlist/   # Wishlist collection view
│   └── writers/    # Followed authors gallery
├── layouts/        # MainLayout (Header, main container, Footer)
├── styles/         # Global styles and Tailwind configuration
└── types/          # Strict TypeScript interfaces matching OpenAPI schema
```

## State Management

- **Server Cache:** `@tanstack/react-query` handles caching, background invalidation, and deduplication of API requests.
- **Client Global State:**
  - `AuthContext`: Tracks JWT token storage, user profile, and automatic token refresh on 401s.
  - `CartContext`: Synchronizes guest sessions (`X-Session-Key`) with account carts on login.
  - `ThemeContext`: Toggles dark/light aesthetic modes.

## Development Scripts

```bash
npm run dev        # Run Vite dev server on http://localhost:5173
npm run build      # Typecheck and produce static assets
npm run test       # Run Vitest component tests
npm run lint       # Run ESLint validation
```
