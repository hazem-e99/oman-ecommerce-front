# Dead Code & Fake Data Report
**Project:** Ecommerce (Alnaseej)  
**Date:** 2026-06-12

---

## 1. UNUSED ADMIN PAGES

| Item | Location | Status |
|------|----------|--------|
| No `coupons` admin page | `src/app/admin/` — missing | Backend + adminApi fully wired, UI page absent |

---

## 2. UNUSED / DISCONNECTED BACKEND ENDPOINTS

| Endpoint | Issue |
|----------|-------|
| `POST /api/banners/:id/image` | Defined in `bannerRoutes.js:12` and mapped to `uploadBannerImage = updateBanner`. The admin banner page never calls `adminApi.uploadBannerImage()` — it sends image in the main update FormData instead. This route is dead. |
| `GET /api/orders/user/:userId` | Exists and works but the admin dashboard never links to per-user order history. Only used by the customer storefront `my-orders` page. |
| `GET /api/reviews/:id` (single review) | Defined in `reviewRoutes.js:8` with admin protection, but `adminApi.getReview()` is never called by any admin page. |
| `GET /api/users/:id` (single user) | `adminApi.getUser()` defined but never called by any admin page — admin always loads the full list. |
| `GET /api/gifts/:id` | `adminApi.getGift()` defined but the gifts admin page never fetches a single gift (always uses the list). |
| `GET /api/products/:id` | `adminApi.getProduct()` defined but admin products page never fetches a single product (uses list + edit form with local state). |

---

## 3. UNUSED FRONTEND API METHODS

Methods defined in `adminApi.ts` that are never called from any admin page:

| Method | File:Line | Called By |
|--------|-----------|-----------|
| `uploadBannerImage()` | `adminApi.ts:177` | Nobody — dead |
| `getProduct()` | `adminApi.ts:77` | Nobody — dead |
| `getGift()` | `adminApi.ts:96` | Nobody — dead |
| `getCategory()` | `adminApi.ts:112` | Nobody — dead |
| `getSubcategory()` | `adminApi.ts:128` | Nobody — dead |
| `getBrand()` | `adminApi.ts:151` | Nobody — dead |
| `getBanner()` | `adminApi.ts:167` | Nobody — dead |
| `getUser()` | `adminApi.ts:182` | Nobody — dead |
| `getCoupon()` | `adminApi.ts:206` | Nobody — dead (no coupons page) |
| `getAllCoupons()` | `adminApi.ts:206` | Nobody — dead (no coupons page) |
| `createCoupon()` | `adminApi.ts:208` | Nobody — dead |
| `updateCoupon()` | `adminApi.ts:210` | Nobody — dead |
| `deleteCoupon()` | `adminApi.ts:215` | Nobody — dead |
| `getReview()` | `adminApi.ts:229` | Nobody — dead |
| `getOrder()` | `adminApi.ts:220` | Nobody — dead |
| `createSubcategoryUnderCategory()` | `adminApi.ts:136` | Nobody — dead |

---

## 4. MOCK / FAKE DATA

| Item | Location | Issue |
|------|----------|-------|
| Hardcoded trend percentages | `src/app/admin/page.tsx:85-91` | `trend={{ value: 12 }}`, `trend={{ value: 8 }}` etc. — fake numbers, not calculated |
| `src/services/mockData.ts` | 2-line empty file | Vestigial — not imported anywhere, safe to delete |
| Default services array | `src/app/admin/services/page.tsx:23-28` | Hard-coded default services used as fallback when localStorage is empty — fine as UX defaults |

---

## 5. LOCALSTORAGE-ONLY FEATURES (No Database)

These features save data to the browser's `localStorage` **only**. Changes are lost when:
- User switches browsers
- User opens incognito/private window
- Browser cache is cleared
- Different device is used
- Backend is deployed to a new server

| Feature | Storage Key | Impact |
|---------|-------------|--------|
| Services highlights | `admin_services` | Homepage service icons may differ per device |
| Translation overrides | `admin_translations` | UI text changes invisible to other users |
| Navbar config | `navbarConfig` | Navigation order/visibility invisible to other users |

**Recommendation:** Extend the `Footer` model (already a DB singleton) to store services, or create a `SiteConfig` collection.

---

## 6. DEAD/UNUSED COMPONENTS

| Component | Location | Usage |
|-----------|----------|-------|
| `HeartSimple.tsx` | `src/components/HeartSimple.tsx` | Marked "Deprecated and unused. Use Heart.tsx" in its own comment header |
| `ProductRow` function | `src/app/admin/recommended/page.tsx:170` | Defined at bottom of file but never rendered (the page uses inline JSX instead) |
| `RecentOrders.tsx` | `src/components/admin/RecentOrders.tsx` | Imported nowhere — dashboard builds its own recent orders inline |

---

## 7. TODO / PLACEHOLDER SECTIONS

None found in production code paths. All `console.error` fallbacks have user-facing error states.

---

## 8. SUMMARY

| Category | Count |
|----------|-------|
| Missing admin UI pages (backend ready) | 1 (Coupons) |
| Dead API endpoints | 6 |
| Dead adminApi methods | 16 |
| Fake/hardcoded data | 1 (dashboard trends) |
| localStorage-only features | 3 |
| Unused components | 3 |
