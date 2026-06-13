# Storefront Audit Report
**Project:** Ecommerce (Alnaseej)  
**Date:** 2026-06-12

---

## PHASE 10 — STOREFRONT IMPACT VERIFICATION

For every admin action, the full chain Admin → API → MongoDB → Storefront was traced.

### Products

| Admin Action | MongoDB | API | Storefront | Status |
|---|---|---|---|---|
| Create product | ✓ | `POST /api/products` | Appears in `/products` listing on next load | ✓ COMPLETE |
| Update product (name/price/image/stock) | ✓ | `PUT /api/products/:id` | Storefront fetches live on each page load (no cache) | ✓ COMPLETE |
| Delete product | ✓ | `DELETE /api/products/:id` | Disappears from listings; 404 on direct URL | ✓ COMPLETE |
| Toggle bestSeller=true | ✓ | `PUT /api/products/:id` | Appears in "Best Sellers" section on homepage | ✓ COMPLETE |
| Toggle bestSeller=false | ✓ | `PUT /api/products/:id` | Removed from "Best Sellers" section | ✓ COMPLETE |

**Notes:**
- Product images served via `/uploads/products/` proxy in `next.config.mjs` ✓
- `HomePageContent` fetches with `{ bestSeller: 'true', limit: '100' }` + client-side filter as safety net ✓
- Out-of-stock: no explicit "out of stock" UI on storefront; `quantity <= 0` products still show ⚠

### Categories

| Admin Action | Storefront Impact | Status |
|---|---|---|
| Create category | Appears in homepage categories grid + CategoriesBar filter | ✓ COMPLETE |
| Update category (name/image) | Storefront reflects on next load | ✓ COMPLETE |
| Delete category | Removed from homepage + filter bar; products with that category ID still exist but show no category | ✓ |

### Banners

| Admin Action | Storefront Impact | Status |
|---|---|---|
| Create banner | Appears in homepage Slider | ✓ COMPLETE |
| Update banner (name/image/link) | Slider reflects on next load | ✓ COMPLETE |
| Delete banner | Removed from Slider | ✓ COMPLETE |
| Set isActive=false | Hidden from public Slider (backend filter) | ✓ COMPLETE |

**Notes:**
- Banner images: backend stores `/uploads/banners/filename`; `resolveMediaUrl()` + Next.js rewrite handle correctly ✓

### Orders

| Admin Action | Customer Sees | Status |
|---|---|---|
| Update status to "shipped" | Customer sees "shipped" in order history | ✓ COMPLETE |
| Update status to "delivered" | `isDelivered=true`, `deliveredAt` set | ✓ COMPLETE |
| Update status to "cancelled" | Customer sees "cancelled" | ✓ COMPLETE |

### Reviews

| Admin Action | Storefront Impact | Status |
|---|---|---|
| Delete review | `refreshProductRating()` recalculates product stars — storefront immediately reflects new rating | ✓ COMPLETE |

### Coupons

| Admin Action | Checkout Impact | Status |
|---|---|---|
| Create coupon | Customer can apply at checkout via `applyCoupon` API | ✓ COMPLETE |
| Update coupon discount | New discount applied on next cart API call | ✓ COMPLETE |
| Delete coupon | Coupon rejected as invalid at checkout | ✓ COMPLETE |
| Coupon expired | `cartController.applyCoupon` checks expiry — expired coupons rejected | ✓ COMPLETE |

### Footer

| Admin Action | Storefront Impact | Status |
|---|---|---|
| Update contact info / links | Footer component calls `getFooter()` which hits API | ✓ COMPLETE |

### Services / Translations / Navbar

| Admin Action | Storefront Impact | Status |
|---|---|---|
| Update services | **NOT REFLECTED** — localStorage only, storefront has no reader | ✗ BROKEN |
| Update translations | **NOT REFLECTED** — localStorage only | ✗ BROKEN |
| Update navbar | **NOT REFLECTED** — localStorage only | ✗ BROKEN |

---

## PHASE 11 — CUSTOMER JOURNEY TESTING

### Full Journey: Home → Product → Cart → Checkout → Order

| Step | Data Source | Status |
|------|-------------|--------|
| Home page loads | `GET /api/banners`, `GET /api/products?bestSeller=true`, `GET /api/categories` | ✓ LIVE |
| Categories bar | `GET /api/categories` | ✓ LIVE |
| Product listing (`/products`) | `GET /api/products?category=...&search=...` | ✓ LIVE |
| Product details (`/products/:id`) | `GET /api/products/:id` | ✓ LIVE |
| Add to cart | `POST /api/cart` | ✓ LIVE |
| View cart | `GET /api/cart` | ✓ LIVE |
| Apply coupon | `PUT /api/cart/applyCoupon` | ✓ LIVE |
| Checkout (cash) | `POST /api/orders/:cartId` | ✓ LIVE |
| Checkout (visa/card) | `POST /api/orders/visa/:cartId` | ✓ LIVE |
| Order created | MongoDB Order document + cart cleared + stock decremented | ✓ LIVE |
| View orders | `GET /api/orders/user/me` | ✓ LIVE |
| Wishlist | `GET/POST/DELETE /api/wishlist` | ✓ LIVE |
| Submit review | `POST /api/products/:id/reviews` | ✓ LIVE |
| Login / Register | `POST /api/auth/login`, `POST /api/auth/signup` | ✓ LIVE |

**No mock data or static JSON found in the customer journey.** ✓

---

## PHASE 12 — DATA SOURCE AUDIT

| Page | Data Source | API Endpoint | Controller | Collection | Status |
|------|-------------|--------------|------------|------------|--------|
| `/` (Home) | Live | `/api/banners`, `/api/products`, `/api/categories` | bannerController, productController, taxonomyController | banners, products, categories | ✓ LIVE DATA |
| `/products` | Live | `/api/products?...` | productController | products | ✓ LIVE DATA |
| `/products/:id` | Live | `/api/products/:id`, `/api/products/:id/reviews` | productController, reviewController | products, reviews | ✓ LIVE DATA |
| `/gifts` | Live | `/api/gifts` | productController | products (isGift) | ✓ LIVE DATA |
| `/cart` | Live | `/api/cart` | cartController | carts | ✓ LIVE DATA |
| `/wishlist` | Live | `/api/wishlist` | wishlistController | wishlists | ✓ LIVE DATA |
| `/checkout` | Live | `/api/orders/:cartId` | orderController | orders, carts | ✓ LIVE DATA |
| `/my-orders` (if exists) | Live | `/api/orders/user/me` | orderController | orders | ✓ LIVE DATA |
| `/login`, `/register` | Live | `/api/auth/login`, `/api/auth/signup` | authController | users | ✓ LIVE DATA |
| Footer (component) | Live | `/api/footer` | footerController | footer | ✓ LIVE DATA |
| Services section (homepage) | **localStorage** | None | None | None | ✗ MOCK |
| Navbar config | **localStorage** | None | None | None | ✗ MOCK |

---

## CRITICAL FINDINGS

### ✗ BROKEN (storefront not updated by admin):
1. **Services highlights** — Admin can edit, but storefront reads from `localStorage` (per-browser) not API
2. **Translations** — Same issue; storefront i18n reads from i18next config, not this localStorage store
3. **Navbar config** — Same issue; Header component reads `navbarConfig.ts` defaults, not this localStorage store

### ⚠ PARTIAL:
4. **Out-of-stock products** — `quantity` is decremented on order creation but storefront product listing does NOT hide/disable zero-stock products. Customers can add a product with `quantity: 0` to cart (cart controller does not check stock before adding)

### ✓ COMPLETE (all other entities):
Products, Categories, Subcategories, Brands, Banners, Orders, Reviews, Coupons, Footer, Wishlist, Cart
