# Alpha — Product Management Admin Dashboard

A production-quality, fully responsive SaaS admin dashboard built for a Front-End Internship assessment. Alpha lets an **Admin** manage a live product catalogue — search, filter, sort, analyze, and publish/hide items — while a **Standard User** browses only the published storefront.

Built with React 19, TypeScript, Vite, Tailwind CSS v4, and the [DummyJSON](https://dummyjson.com/) Products API.

Live Link: https://alpha-six-murex.vercel.app/login

---

## ✨ Features

- **Responsive dashboard shell** — collapsible sidebar, top navbar (search/theme/notifications/profile), fully adaptive from mobile → desktop
- **Product listing** — grid & table views, image, name, category, price, stock, rating
- **Search, multi-category filter, rating filter, sort** (price / rating / name) — all debounced and URL-synced
- **Pagination** with page-range controls
- **Product detail page** with image carousel, description, specs, and reviews
- **Analytics dashboard** — total products, average rating, total inventory value, category distribution (bar + pie charts via Recharts)
- **Authentication & RBAC** — two demo roles (Admin / User) gated by protected routes
- **Admin publish/hide control** — Users only ever see "Published" products
- **URL state synchronization** — `/products?category=beauty&rating=4&sort=price-asc&page=2` is fully shareable and refresh-safe
- **Performance:** debounced search, `React.memo`, `useMemo`, `useCallback`, and route-level lazy loading (all 5 optimization techniques implemented)
- **Bonus:** simulated real-time inventory updates (polling) + drag-to-reorder / show-hide column customization
- **Light/dark mode**, loading skeletons, empty states, error states, 404 page, toast notifications

---

## 🧱 Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 19 + TypeScript + Vite |
| Styling | Tailwind CSS v4 |
| Routing | React Router DOM v7 |
| State | Zustand (auth, publish status, UI/columns) + Context API (theme) |
| Data fetching | Axios |
| Charts | Recharts |
| Icons | react-icons |
| Notifications | react-hot-toast |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── charts/          # CategoryBarChart, CategoryPieChart
│   ├── dashboard/        # StatCard
│   ├── layout/           # Sidebar, Topbar, ProfileMenu
│   ├── products/         # SearchBar, FilterBar, ProductCard, ProductTable,
│   │                      # Pagination, ImageCarousel, ColumnCustomizer, LiveUpdatesPanel
│   └── ui/                # Button, Card, Badge, StarRating, Skeletons, StateViews, PageLoader
├── context/               # ThemeContext (light/dark mode)
├── hooks/                 # useDebounce, useProducts, useUrlFilters, useFilteredProducts,
│                           # useAnalytics, useClickOutside, useRealtimeSimulation
├── layouts/               # DashboardLayout
├── pages/
│   ├── Auth/Login.tsx
│   ├── Dashboard/Overview.tsx, Analytics.tsx
│   ├── Products/ProductList.tsx, ProductDetail.tsx
│   └── NotFound.tsx
├── routes/                # ProtectedRoute (auth + RBAC guard)
├── services/              # api.ts (axios instance), productService.ts
├── store/                 # authStore, publishStore, uiStore (Zustand)
├── types/                 # index.ts — all shared TypeScript interfaces
└── utils/                 # constants.ts, formatters.ts
```

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
# → http://localhost:5173

# 3. Production build
npm run build

# 4. Preview the production build locally
npm run preview
```

### Demo credentials

| Role | Email | Password |
|---|---|---|
| Admin | `admin@alpha.com` | `admin123` |
| User | `user@alpha.com` | `user123` |

(Buttons on the login screen auto-fill these for convenience.)

---

## 🔐 Auth & Role-Based Access — how it works

There's no real backend, per the assignment spec, so auth is a mocked local check against two hardcoded accounts (`src/utils/constants.ts`). On successful login, the resolved `AuthUser` (email, name, role, avatar) is persisted to `localStorage` via a Zustand `persist` middleware store (`src/store/authStore.ts`), so refreshing the page keeps you logged in.

- **`ProtectedRoute`** (`src/routes/ProtectedRoute.tsx`) redirects unauthenticated visitors to `/login`, and additionally accepts an `allowedRoles` prop — used to gate `/dashboard` and `/dashboard/analytics` to `admin` only.
- **User role** never sees a "Hidden" product, at the data layer (`useFilteredProducts` filters them out before rendering), not just visually.

## 📌 Publish/Hide persistence

Since DummyJSON doesn't persist writes, publish state is modeled as a `Record<productId, 'published' | 'hidden'>` in `usePublishStore` (Zustand + `persist`). Any product without an explicit override falls back to a **deterministic pseudo-random default** (`deterministicPublish` in `utils/formatters.ts`) so the catalogue looks realistic (~70% published) on first load, and is stable across reloads for a given product ID.

## 🔗 URL State Synchronization

`useUrlFilters` (`src/hooks/useUrlFilters.ts`) is the single source of truth for search/category/rating/sort/page — it reads and writes `URLSearchParams` directly, so:
- Refreshing the page preserves every filter
- The URL is shareable/bookmarkable, e.g. `/products?search=phone&category=smartphones,laptops&rating=4&sort=price&order=desc&page=2`
- There is no duplicate "filter state" living in `useState` that could drift from the URL

## ⚡ Performance optimizations (all 5 implemented)

1. **Debounced search** — `useDebounce` delays filtering until 350ms after the user stops typing
2. **`React.memo`** — every presentational component (`ProductCard`, `ProductTable`, `Badge`, `StarRating`, `StatCard`, etc.) is memoized
3. **`useMemo`** — `useFilteredProducts` and `useAnalytics` recompute only when their real dependencies change, not on every render
4. **`useCallback`** — event handlers passed down to memoized children (`handleTogglePublish`, `handleSortChange`, etc.) are stable across renders
5. **Lazy loading** — every route is `React.lazy` + `Suspense`-wrapped (see `App.tsx`), and product images use `loading="lazy"`

## 🎁 Bonus features implemented

- **Real-time updates (polling)** — `useRealtimeSimulation` mutates a random product's price/stock every 8s when "Live updates" is toggled on, emitting an event feed (`LiveUpdatesPanel`). This simulates what a WebSocket push would look like without needing a real server.
- **Column customization** — `ColumnCustomizer` lets Admins show/hide and drag-to-reorder table columns, persisted via `useUiStore`.

---

## ☁️ Deploying to Vercel

```bash
npm install -g vercel
vercel login
vercel --prod
```

Or via the Vercel dashboard:
1. Push this repo to GitHub (see below)
2. **Import Project** on vercel.com/new
3. Framework preset: **Vite** (auto-detected)
4. Build command: `npm run build` · Output directory: `dist`
5. Deploy — no environment variables required (DummyJSON is a public API)
6. Ensure the deployment's visibility is **Public** (Project Settings → Deployment Protection → off), since the assignment requires an accessible link with no login wall

## 📦 Pushing to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Alpha product management dashboard"
git branch -M main
git remote add origin https://github.com/Shyam5806/alpha.git
git push -u origin main
```

---

## ✅ Optimization / Submission Checklist

- [x] Responsive sidebar, topbar, main content, profile section
- [x] Product table/grid with image, name, category, price, stock, rating
- [x] Search, multi-category filter, sort (price/rating/name), pagination
- [x] Product detail page with image carousel, description, category
- [x] Analytics: total products, avg rating, inventory value, category distribution (chart)
- [x] 5/3 performance techniques implemented (debounce, memo, useMemo, useCallback, lazy load)
- [x] URL state synchronization for all filters
- [x] Login page, Admin/User roles, protected routes, Admin-only publish/hide
- [x] Bonus: real-time simulation (polling) + column customization
- [x] Loading/error/empty states, 404 page, toasts
- [x] Project named "Alpha"
- [ ] Deploy to Vercel/Heroku (public, no login wall) — you'll do this after cloning the repo
- [ ] Push to a public GitHub repo named "Alpha"

---

## 🎤 Interview Prep — Architecture Explanation

**"Walk me through your architecture."**
Feature-based folder structure separating UI (`components/`), routing (`routes/`, `layouts/`), business logic (`hooks/`, `services/`), and state (`store/`, `context/`). Data fetches once (`useProducts`) and all downstream views — grid, table, analytics — derive from that single source via memoized selector hooks, rather than each page re-fetching or re-filtering independently.

**"Why Zustand *and* Context, instead of just one?"**
Zustand for state that needs to persist across reloads (auth, publish overrides, column config) — its `persist` middleware makes localStorage sync trivial. Context for theme, since it's simple and the assignment explicitly asked both approaches be demonstrated.

**"How does URL state sync work under the hood?"**
`useUrlFilters` treats `URLSearchParams` as the single source of truth — there's no parallel `useState` for filters that could drift out of sync with the URL. Every filter change writes directly to `searchParams`, so back/forward navigation and page refreshes naturally "just work."

**"How would this differ with a real backend?"**
Publish/hide state and pagination would move server-side. The real-time simulation's `setInterval` would become a genuine WebSocket subscription; the event shape was designed to match 1:1 so swapping the transport wouldn't require UI changes.

**"What would you do differently with more time?"**
Automated tests (RTL + Playwright), virtualization for the table at larger scale, server-side pagination once a real backend exists.

### Anticipated interviewer questions

| Question | Short answer |
|---|---|
| Why pagination over infinite scroll? | Assignment allows either; pagination gives predictable URL state and is more accessible than scroll-triggered fetches. |
| How do you prevent Users from ever seeing hidden products? | Filtering happens in the data-derivation hook before any component receives the list — not a CSS/UI-only hide. |
| How is inventory value calculated? | `Σ (price × stock)` across the filtered dataset, in `useAnalytics`. |
| Why fetch all ~194 products up front? | DummyJSON can't combine search+filter+sort server-side in one call; the dataset is small enough that client-side filtering keeps the UX instantaneous. |
| How is dark mode implemented? | Tailwind v4 class-based `dark:` variant toggled by adding/removing `.dark` on `<html>`, driven by `ThemeContext`. |
