# Admin Dashboard Audit Report
**Project:** Ecommerce (Alnaseej / النزيج) — Omani Traditional Wear  
**Audit Date:** 2026-06-12  
**Auditor:** Claude Fable 5 — Full-Stack QA / Backend / Architect

---

## PHASE 1 — PROJECT DISCOVERY

### Admin Pages Found (16 total)

| # | Page | Route | Status |
|---|------|-------|--------|
| 1 | Dashboard | `/admin` | PARTIAL |
| 2 | Products | `/admin/products` | WORKING |
| 3 | Gifts | `/admin/gifts` | WORKING |
| 4 | Categories | `/admin/categories` | WORKING |
| 5 | Subcategories | `/admin/subcategories` | WORKING |
| 6 | Brands | `/admin/brands` | WORKING |
| 7 | Banners | `/admin/banners` | PARTIAL |
| 8 | Orders | `/admin/orders` | WORKING |
| 9 | Users | `/admin/users` | PARTIAL |
| 10 | Reviews | `/admin/reviews` | PARTIAL |
| 11 | Footer | `/admin/footer` | WORKING |
| 12 | Services | `/admin/services` | BROKEN |
| 13 | Translations | `/admin/translations` | BROKEN |
| 14 | Navbar | `/admin/navbar` | BROKEN |
| 15 | Best Sellers / Recommended | `/admin/recommended` | PARTIAL |
| 16 | Admin Layout | `/admin/layout.tsx` | WORKING |

### Backend Resources Found

| Resource | Route | Controller | Model |
|----------|-------|------------|-------|
| Auth | `/api/auth` | authController | User |
| Products | `/api/products` | productController | Product |
| Gifts | `/api/gifts` | productController | Product (isGift flag) |
| Categories | `/api/categories` | taxonomyController | Category |
| Subcategories | `/api/subcategories` | taxonomyController | Subcategory |
| Brands | `/api/brands` | taxonomyController | Brand |
| Banners | `/api/banners` | bannerController | Banner |
| Cart | `/api/cart` | cartController | Cart |
| Wishlist | `/api/wishlist` | wishlistController | Wishlist |
| Orders | `/api/orders` | orderController | Order |
| Reviews | `/api/reviews` | reviewController | Review |
| Users | `/api/users` | userController | User |
| Coupons | `/api/coupons` | couponController | Coupon |
| Footer | `/api/footer` | footerController | Footer |

---

## PHASE 2 — FEATURE MAPPING

### Feature: Dashboard
- **Frontend Route:** `/admin`  
- **Components:** StatsCard, AdminSidebar, AdminHeader  
- **API Calls:** `getAllProducts`, `getAllOrders`, `getAllUsers`  
- **Backend Endpoints:** `GET /api/products`, `GET /api/orders`, `GET /api/users`  
- **Status:** PARTIAL  
- **Issues:**  
  - Trend percentages (`+12%`, `+8%`, etc.) are **hardcoded fake values** — not calculated from real data  
  - No date range filter for revenue  

### Feature: Products
- **Frontend Route:** `/admin/products`  
- **Components:** ProductForm, ProductsTable, ConfirmModal  
- **API Calls:** `getAllProducts`, `createProduct`, `updateProduct`, `deleteProduct`  
- **Backend Endpoints:** `GET/POST/PUT/DELETE /api/products/:id`  
- **Status:** WORKING  

### Feature: Gifts
- **Frontend Route:** `/admin/gifts`  
- **Components:** ProductForm (isGift=true), ConfirmModal  
- **API Calls:** `getAllGifts`, `createGift`, `updateGift`, `deleteGift`  
- **Backend Endpoints:** `GET/POST/PUT/DELETE /api/gifts/:id`  
- **Status:** WORKING  

### Feature: Categories
- **Frontend Route:** `/admin/categories`  
- **Components:** CategoryForm  
- **API Calls:** `getAllCategories`, `createCategory`, `updateCategory`, `deleteCategory`  
- **Backend Endpoints:** `GET/POST/PUT/DELETE /api/categories/:id`  
- **Status:** WORKING  

### Feature: Subcategories
- **Frontend Route:** `/admin/subcategories`  
- **Components:** SubcategoryForm  
- **API Calls:** `getAllSubcategories`, `createSubcategory`, `updateSubcategory`, `deleteSubcategory`  
- **Backend Endpoints:** `GET/POST/PUT/DELETE /api/subcategories/:id`  
- **Status:** WORKING  

### Feature: Brands
- **Frontend Route:** `/admin/brands`  
- **Components:** BrandForm, BrandsTable  
- **API Calls:** `getAllBrands`, `createBrand`, `updateBrand`, `deleteBrand`  
- **Backend Endpoints:** `GET/POST/PUT/DELETE /api/brands/:id`  
- **Status:** WORKING  

### Feature: Banners
- **Frontend Route:** `/admin/banners`  
- **Components:** inline form, image upload  
- **API Calls:** `getAllBanners`, `createBanner`, `updateBanner`, `deleteBanner`  
- **Backend Endpoints:** `GET/POST/PUT/DELETE /api/banners/:id`  
- **Status:** PARTIAL  
- **Issues:**  
  - `bannerController.listBanners` accesses `req.user?.role` but `req.user` is **undefined** when called without auth (public GET) — will throw TypeError if the user context is absent and `?.` wasn't protecting the nested `.role` property  
  - Image path: backend stores `/uploads/banners/filename`, frontend `getBannerImageSrc` constructs correct URL ✓  

### Feature: Orders
- **Frontend Route:** `/admin/orders`  
- **Components:** OrdersTable, OrderDetailsModal, ConfirmModal  
- **API Calls:** `getAllOrders`, `updateOrderStatus`  
- **Backend Endpoints:** `GET /api/orders`, `PUT /api/orders/:id`  
- **Status:** WORKING  

### Feature: Users
- **Frontend Route:** `/admin/users`  
- **Components:** UsersTable, UserForm, ConfirmModal  
- **API Calls:** `getAllUsers`, `createUser`, `updateUser`, `deleteUser`, `toggleUserActive`, `changeUserPassword`  
- **Backend Endpoints:** `GET/POST/PUT/DELETE /api/users/:id`, `PUT /api/users/changePassword/:id`  
- **Status:** PARTIAL  
- **Issues:**  
  - `toggleUserActive` and `deleteUser` **both call `DELETE /users/:id`** — there is no way to reactivate a user from the admin UI. The backend `deleteUser` only does `{ active: false }` (soft-delete), so calling it twice doesn't toggle back  
  - The "Delete" button and "Toggle Active" button are wired to the same endpoint — no real toggle exists  

### Feature: Reviews
- **Frontend Route:** `/admin/reviews`  
- **Components:** table, ConfirmModal  
- **API Calls:** `getAllReviews`, `deleteReview`  
- **Backend Endpoints:** `GET /api/reviews`, `DELETE /api/reviews/:id`  
- **Status:** PARTIAL  
- **Issues:**  
  - `reviewController.deleteReview` permission check: `review.user !== req.user._id` compares a **populated User object** (`review.user`) with a string ID — always `true` for non-admins, effectively blocking non-admin deletions (which is fine for admin use), BUT admin deletions hit the `!== admin` guard correctly ✓  
  - However the check `req.user.role !== "admin"` at line 66 is correct; the secondary `review.user !== req.user._id` uses object reference which is always falsy-compared  

### Feature: Footer
- **Frontend Route:** `/admin/footer`  
- **API Calls:** `getFooter`, `updateFooter`  
- **Backend Endpoints:** `GET/PUT /api/footer`  
- **Status:** WORKING  

### Feature: Services
- **Frontend Route:** `/admin/services`  
- **Data Source:** `localStorage` only  
- **Backend Endpoint:** NONE  
- **Status:** BROKEN — localStorage-only; not persisted to DB; changes lost on device switch, incognito, or browser clear  

### Feature: Translations
- **Frontend Route:** `/admin/translations`  
- **Data Source:** `localStorage` only  
- **Backend Endpoint:** NONE  
- **Status:** BROKEN — localStorage-only  

### Feature: Navbar Manager
- **Frontend Route:** `/admin/navbar`  
- **Data Source:** `localStorage` only  
- **Backend Endpoint:** NONE  
- **Status:** BROKEN — localStorage-only  

### Feature: Best Sellers / Recommended
- **Frontend Route:** `/admin/recommended`  
- **API Calls:** `getAllProducts`, `updateProduct`  
- **Backend Endpoints:** `GET /api/products`, `PUT /api/products/:id`  
- **Status:** PARTIAL  
- **Issues:**  
  - Product model `pre('save')` hook forcibly syncs `bestSeller ↔ isBestSeller ↔ isRecommended` — toggling `bestSeller` from admin also sets `isRecommended = bestSeller` and vice versa; these flags cannot be set independently  
  - No dedicated `/api/products/best-sellers` endpoint — admin page fetches ALL products then filters client-side (performance concern at scale)  

---

## PHASE 3 — CRUD VERIFICATION

### Products ✓
| Operation | Button | Form | API | Controller | DB | Status |
|-----------|--------|------|-----|------------|----|--------|
| CREATE | ✓ | ✓ | ✓ | ✓ | ✓ | WORKING |
| READ | ✓ | — | ✓ | ✓ | ✓ | WORKING |
| UPDATE | ✓ | ✓ | ✓ | ✓ | ✓ | WORKING |
| DELETE | ✓ | — | ✓ | ✓ | ✓ | WORKING |

### Categories ✓
| Operation | Status |
|-----------|--------|
| CREATE | WORKING |
| READ | WORKING |
| UPDATE | WORKING |
| DELETE | WORKING |

### Orders ✓
| Operation | Status |
|-----------|--------|
| READ | WORKING |
| UPDATE (status) | WORKING |
| CREATE (storefront) | WORKING |
| DELETE | NOT IMPLEMENTED (intentional) |

### Users ⚠
| Operation | Status |
|-----------|--------|
| CREATE | WORKING |
| READ | WORKING |
| UPDATE | WORKING |
| DELETE (soft) | WORKING |
| TOGGLE ACTIVE | BROKEN — calls DELETE endpoint, no reactivation |

### Reviews ⚠
| Operation | Status |
|-----------|--------|
| READ (admin) | WORKING |
| DELETE | WORKING (admin bypasses user check correctly) |
| CREATE | Storefront only — not admin |
| UPDATE | Storefront only — not admin |

### Banners ✓
| Operation | Status |
|-----------|--------|
| CREATE | WORKING |
| READ | WORKING |
| UPDATE | WORKING |
| DELETE | WORKING |

### Coupons ✓
| Operation | Status |
|-----------|--------|
| CREATE | WORKING |
| READ | WORKING |
| UPDATE | WORKING |
| DELETE | WORKING |

> **Note:** There is NO admin UI page for Coupons. `adminApi.ts` has all coupon methods wired but `/admin/coupons/page.tsx` does not exist. Coupons are **completely unreachable from the admin dashboard**.

### Footer ✓
| Operation | Status |
|-----------|--------|
| READ | WORKING |
| UPDATE | WORKING |

### Services / Translations / Navbar
| Operation | Status |
|-----------|--------|
| CREATE/UPDATE/DELETE | BROKEN — localStorage only, no DB |

---

## PHASE 4 — END-TO-END CONNECTION TEST

### Flow: Create Product → Appears in Storefront
1. Admin clicks "Add Product" ✓  
2. Fills ProductForm, submits ✓  
3. `POST /api/products` with FormData ✓  
4. `productController.createProduct` runs ✓  
5. `Product.create(data)` → MongoDB insert ✓  
6. Storefront `getProducts()` → `GET /api/products` → returns new product ✓  
7. Homepage categories & best-sellers refresh on next load ✓  
**Result: COMPLETE ✓**

### Flow: Toggle Best Seller → Appears in Homepage Best Sellers Section
1. Admin opens `/admin/recommended` ✓  
2. Searches, clicks "Add" ✓  
3. `PUT /api/products/:id` with `{ bestSeller: true }` ✓  
4. Backend `findByIdAndUpdate` — saves `bestSeller: true` ✓  
5. Pre-save hook NOT triggered by `findByIdAndUpdate` (hook only runs on `.save()`) — so `isBestSeller` and `isRecommended` may NOT be synced ⚠  
6. Storefront `getProducts({ bestSeller: 'true' })` filters on `bestSeller` field ✓  
7. `HomePageContent.fetchBestSellers` filters `p.bestSeller === true` client-side as safety net ✓  
**Result: WORKING but pre-save hook bypass is a latent inconsistency**

### Flow: Update Banner → Visible in Slider
1. Admin uploads banner image ✓  
2. `PUT /api/banners/:id` with FormData ✓  
3. `bannerController.updateBanner` → saves `/uploads/banners/filename` ✓  
4. `Slider` component calls `getBanners()` → `resolveMediaUrl()` → proxied through Next.js `/uploads/*` rewrite ✓  
**Result: COMPLETE ✓**

### Flow: Update Order Status → Customer Sees New Status
1. Admin selects new status ✓  
2. `PUT /api/orders/:id` with `{ orderStatus: "shipped" }` ✓  
3. `orderController.updateOrder` — if `"delivered"` also sets `isDelivered: true` ✓  
4. Customer calls `GET /api/orders/user/:userId` → returns updated order ✓  
**Result: COMPLETE ✓**

### Flow: Update Footer → Visible in Storefront Footer
1. Admin edits footer fields ✓  
2. `PUT /api/footer` → `footerController.updateFooter` → upsert ✓  
3. Storefront `getFooter()` fetches from `/api/footer` ✓  
**Result: COMPLETE ✓**

### Flow: Admin Services/Translations/Navbar → Visible in Storefront
1. Admin edits service, saves ✓  
2. Saved to `localStorage` only ✗  
3. Storefront reads... nothing (no shared store, no API) ✗  
**Result: BROKEN — storefront does not read from localStorage**

---

## PHASE 5 — DATABASE VERIFICATION

| Collection | Model | Controller | API | Frontend | Status |
|------------|-------|------------|-----|----------|--------|
| products | ✓ | ✓ | ✓ | ✓ | CONNECTED |
| categories | ✓ | ✓ | ✓ | ✓ | CONNECTED |
| subcategories | ✓ | ✓ | ✓ | ✓ | CONNECTED |
| brands | ✓ | ✓ | ✓ | ✓ | CONNECTED |
| banners | ✓ | ✓ | ✓ | ✓ | CONNECTED |
| users | ✓ | ✓ | ✓ | ✓ | CONNECTED |
| orders | ✓ | ✓ | ✓ | ✓ | CONNECTED |
| carts | ✓ | ✓ | ✓ | ✓ | CONNECTED |
| wishlists | ✓ | ✓ | ✓ | ✓ | CONNECTED |
| reviews | ✓ | ✓ | ✓ | ✓ | CONNECTED |
| coupons | ✓ | ✓ (no UI page) | ✓ | ✗ | MISSING UI |
| footer | ✓ | ✓ | ✓ | ✓ | CONNECTED |

---

## PHASE 7 — SECURITY AUDIT

| Check | Status | Notes |
|-------|--------|-------|
| JWT on all write endpoints | ✓ PASS | `protect` middleware applied |
| Admin role check on admin routes | ✓ PASS | `restrictTo("admin","manager")` applied |
| User data isolation | ✓ PASS | `getUserOrders` checks userId |
| Password excluded from responses | ✓ PASS | `select: false` on password field |
| Password hashing | ✓ PASS | bcrypt, 12 rounds |
| Mongo injection | ✓ PASS | Mongoose ORM used throughout |
| File upload type restriction | ✓ PASS | Only image/* accepted |
| File size limit | ✓ PASS | 10MB limit |
| `GET /api/reviews` unprotected | ⚠ WARN | Anyone can read all reviews (acceptable for public store) |
| `GET /api/users` requires admin | ✓ PASS | `restrictTo("admin","manager")` |
| `toggleUserActive` = soft-delete only | ⚠ WARN | No way to re-activate user from admin UI |
| Dashboard stats expose full order/user data | ⚠ NOTE | Admin fetches all orders to compute revenue — no aggregation endpoint |
| JWT_SECRET fallback `"development_secret"` | 🔴 HIGH | If `JWT_SECRET` env var missing in prod, tokens are signed with a known string |

---

## SUMMARY OF BUGS FOUND

| # | Bug | Severity | Location |
|---|-----|----------|----------|
| 1 | `toggleUserActive` calls DELETE (deactivate), no real toggle/reactivate | HIGH | `adminApi.ts:197`, `userRoutes.js` |
| 2 | Dashboard trend % are hardcoded fake values | MEDIUM | `admin/page.tsx:85-91` |
| 3 | `bannerController.listBanners` — `req.user?.role` is safe but relies on optional chaining; a missing `protect` call on public routes means banners with `isActive:false` are never hidden from public — **all banners show regardless of isActive** | MEDIUM | `bannerController.js:14` |
| 4 | Services, Translations, Navbar — localStorage only, not persisted to DB | HIGH | `admin/services`, `admin/translations`, `admin/navbar` |
| 5 | Product model pre-save hook ties `bestSeller`, `isBestSeller`, `isRecommended` together — `findByIdAndUpdate` bypasses hook, causing inconsistency | MEDIUM | `Product.js:54-58` |
| 6 | No admin UI page for Coupons despite full backend + adminApi wiring | HIGH | Missing `src/app/admin/coupons/page.tsx` |
| 7 | `JWT_SECRET` fallback to `"development_secret"` in authMiddleware | CRITICAL | `authMiddleware.js:12` |
| 8 | Order model has both `cartItems[]` and `items[]` arrays — same data stored twice | LOW | `Order.js:20-21` |
| 9 | `reviewController.updateReview` permission check: `review.user !== req.user._id` compares object to string — always `true` for non-admins, blocking updates | MEDIUM | `reviewController.js:52` |
