# Legacy API Audit — Ecommerce Platform (Watani / Al-Naseej)

Generated: 2026-06-12  
Auditor: Senior Backend Engineer  
Source scanned: `src/services/clientApi.ts`, `src/services/adminApi.ts`, `src/services/api.js`, `src/services/mockData.ts`, all page components

---

## Summary

The frontend communicates exclusively through two service files:
- `src/services/clientApi.ts` (762 lines) — customer-facing endpoints
- `src/services/adminApi.ts` (239 lines) — admin endpoints

Both target `http://localhost:5000/api` via the `NEXT_PUBLIC_API_URL` env var.  
The Next.js proxy in `next.config.mjs` forwards requests with header `x-api-request: 1` to the backend.

---

## Endpoint Audit

### 1. `/auth/signup` — POST
- **Usage:** `src/services/clientApi.ts:235`, `src/components/RegisterForm.tsx`
- **Active:** YES
- **Keep:** YES
- **Reason:** Core registration endpoint, fully wired to frontend RegisterForm

---

### 2. `/auth/login` — POST
- **Usage:** `src/services/clientApi.ts:286`, `src/components/LoginForm.tsx`
- **Active:** YES
- **Keep:** YES
- **Reason:** Core login endpoint

---

### 3. `/auth/forgetPassword` — POST
- **Usage:** `src/services/clientApi.ts:328`, `src/app/forgot-password/page.tsx`
- **Active:** YES
- **Keep:** YES
- **Reason:** Password reset flow step 1

---

### 4. `/auth/verifyResetCode` — POST
- **Usage:** `src/services/clientApi.ts:349`, `src/app/verify-reset-code/page.tsx`
- **Active:** YES
- **Keep:** YES
- **Reason:** Password reset flow step 2

---

### 5. `/auth/resetPassword` — PUT
- **Usage:** `src/services/clientApi.ts:676`, `src/app/reset-password/page.tsx`
- **Active:** YES
- **Keep:** YES
- **Reason:** Password reset flow step 3

---

### 6. `/products` — GET (public)
- **Usage:** `src/services/clientApi.ts:123`, multiple pages
- **Active:** YES
- **Keep:** YES
- **Reason:** Core product listing with search/filter support

---

### 7. `/products/:id` — GET (public)
- **Usage:** `src/services/clientApi.ts:130`, `src/app/products/[id]/page.tsx`
- **Active:** YES
- **Keep:** YES
- **Reason:** Product detail page

---

### 8. `/products` — POST (admin)
- **Usage:** `src/services/adminApi.ts:78`, admin products page
- **Active:** YES
- **Keep:** YES
- **Reason:** Admin product creation with FormData support

---

### 9. `/products/:id` — PUT/DELETE (admin)
- **Usage:** `src/services/adminApi.ts:83,88`
- **Active:** YES
- **Keep:** YES
- **Reason:** Admin product management

---

### 10. `/products/:productId/reviews` — GET/POST
- **Usage:** `src/services/clientApi.ts:697,702`
- **Active:** YES
- **Keep:** YES
- **Reason:** Product review display and creation

---

### 11. `/gifts` — GET/POST/PUT/DELETE
- **Usage:** `src/services/clientApi.ts:201`, `src/services/adminApi.ts:92-108`
- **Active:** YES
- **Keep:** YES
- **Reason:** Gift items are special products with price=0, used on categories/gifts pages

---

### 12. `/categories` and `/categories/:id` — GET/POST/PUT/DELETE
- **Usage:** `src/services/clientApi.ts:170,176`, `src/services/adminApi.ts:111-124`
- **Active:** YES
- **Keep:** YES
- **Reason:** Core product taxonomy

---

### 13. `/categories/:id/subcategories` — GET/POST
- **Usage:** `src/services/clientApi.ts:757`, `src/services/adminApi.ts:136`
- **Active:** YES
- **Keep:** YES
- **Reason:** Nested subcategory navigation and admin creation

---

### 14. `/subcategories` and `/subcategories/:id` — GET/POST/PUT/DELETE
- **Usage:** `src/services/clientApi.ts:183,208`, `src/services/adminApi.ts:127-147`
- **Active:** YES
- **Keep:** YES
- **Reason:** Product subcategory management

---

### 15. `/brands` and `/brands/:id` — GET/POST/PUT/DELETE
- **Usage:** `src/services/clientApi.ts:215,221`, `src/services/adminApi.ts:150-163`
- **Active:** YES
- **Keep:** YES
- **Reason:** Brand listing and management

---

### 16. `/banners` — GET/POST/PUT/DELETE
- **Usage:** `src/services/clientApi.ts:189`, `src/services/adminApi.ts:165-178`
- **Active:** YES
- **Keep:** YES
- **Reason:** Homepage promotional banners (Slider component)

---

### 17. `/banners/:id/image` — POST
- **Usage:** `src/services/adminApi.ts:177`
- **Active:** PARTIALLY (defined but admin UI uses main update FormData instead)
- **Keep:** YES
- **Reason:** Small upload helper; keep for future explicit image-only upload support

---

### 18. `/footer` — GET/PUT
- **Usage:** `src/services/clientApi.ts:196`, `src/services/adminApi.ts:232-238`
- **Active:** YES
- **Keep:** YES
- **Reason:** Site footer content is dynamic and admin-editable

---

### 19. `/cart` — GET/POST/DELETE
- **Usage:** `src/services/clientApi.ts:410-570`
- **Active:** YES
- **Keep:** YES
- **Reason:** Core cart functionality

---

### 20. `/cart/:itemId` — PUT/DELETE
- **Usage:** `src/services/clientApi.ts:481,514`
- **Active:** YES
- **Keep:** YES
- **Reason:** Cart item quantity updates and removal

---

### 21. `/cart/applyCoupon` — PUT
- **Usage:** `src/services/clientApi.ts:739`, checkout page
- **Active:** YES
- **Keep:** YES
- **Reason:** Coupon discount application to cart

---

### 22. `/wishlist` — GET/POST
- **Usage:** `src/services/clientApi.ts:370,383`, WishlistProvider
- **Active:** YES
- **Keep:** YES
- **Reason:** User wishlist/favorites

---

### 23. `/wishlist/:productId` — DELETE
- **Usage:** `src/services/clientApi.ts:400`
- **Active:** YES
- **Keep:** YES
- **Reason:** Wishlist item removal

---

### 24. `/orders/:cartId` — POST (cash)
- **Usage:** `src/services/clientApi.ts:573`
- **Active:** YES
- **Keep:** YES
- **Reason:** Cash-on-delivery order creation

---

### 25. `/orders/visa/:cartId` — POST
- **Usage:** `src/services/clientApi.ts:595`
- **Active:** YES
- **Keep:** YES
- **Reason:** Card/visa order creation (mock card processing, marks order isPaid=true)

---

### 26. `/orders/user/:userId` — GET
- **Usage:** `src/services/clientApi.ts:586`
- **Active:** YES
- **Keep:** YES
- **Reason:** Customer order history page

---

### 27. `/orders` — GET (admin)
- **Usage:** `src/services/adminApi.ts:217`
- **Active:** YES
- **Keep:** YES
- **Reason:** Admin order management dashboard

---

### 28. `/orders/:id` — GET/PUT (admin)
- **Usage:** `src/services/adminApi.ts:218,219`
- **Active:** YES
- **Keep:** YES
- **Reason:** Admin order detail + status update

---

### 29. `/reviews` — GET
- **Usage:** `src/services/clientApi.ts:690`
- **Active:** YES
- **Keep:** YES
- **Reason:** Public reviews listing page

---

### 30. `/reviews/:id` — PUT/DELETE
- **Usage:** `src/services/clientApi.ts:715,728`, `src/services/adminApi.ts:226-229`
- **Active:** YES
- **Keep:** YES
- **Reason:** Review management for users and admins

---

### 31. `/users/getMe` — GET
- **Usage:** `src/services/clientApi.ts:629`
- **Active:** YES
- **Keep:** YES
- **Reason:** User profile loading

---

### 32. `/users/updateMyData` — PUT
- **Usage:** `src/services/clientApi.ts:637`
- **Active:** YES
- **Keep:** YES
- **Reason:** User profile update

---

### 33. `/users/changeMyPassword` — PUT
- **Usage:** `src/services/clientApi.ts:651`
- **Active:** YES
- **Keep:** YES
- **Reason:** Self-service password change

---

### 34. `/users/deactivateMyAccount` — DELETE
- **Usage:** `src/services/clientApi.ts:664`
- **Active:** YES
- **Keep:** YES
- **Reason:** Account deactivation

---

### 35. `/users` — GET/POST (admin)
- **Usage:** `src/services/adminApi.ts:181,182`
- **Active:** YES
- **Keep:** YES
- **Reason:** Admin user management

---

### 36. `/users/:id` — GET/PUT/DELETE (admin)
- **Usage:** `src/services/adminApi.ts:183-194`
- **Active:** YES
- **Keep:** YES
- **Reason:** Admin user CRUD

---

### 37. `/users/:id/toggle-active` — PATCH
- **Usage:** `src/services/adminApi.ts:195`
- **Active:** YES
- **Keep:** YES
- **Reason:** Admin user activation/suspension toggle

---

### 38. `/users/changePassword/:id` — PUT (admin)
- **Usage:** `src/services/adminApi.ts:197`
- **Active:** YES
- **Keep:** YES
- **Reason:** Admin password change for any user

---

### 39. `/coupons` — GET/POST/PUT/DELETE (admin)
- **Usage:** `src/services/adminApi.ts:203-214`
- **Active:** YES (admin coupon page in `/admin/coupons`)
- **Keep:** YES
- **Reason:** Coupon management; required for cart coupon validation

---

## Deprecated / Legacy Integrations

### A. `src/services/api.js`
- **Content:** Single comment line: `// Deprecated and unused legacy API helper. Use clientApi.ts instead.`
- **Status:** DEPRECATED
- **Action:** Can be safely deleted. No imports found.

### B. `src/services/mockData.ts`
- **Content:** `// Deprecated and unused mock data definitions. export {};`
- **Status:** DEPRECATED
- **Action:** Can be safely deleted. No imports found.

### C. `src/data/*.json` files at runtime
- **Files:** `products.json`, `categories.json`, `brands.json`, `subcategories.json`, `gifts.json`, `orders.json`, `users.json`
- **Status:** Used ONLY by the seed script (`backend/src/seed/seed.js`), NOT imported at runtime
- **Action:** Keep for seed purposes. Do NOT import in frontend components.

---

## Summary Table

| # | Endpoint | Method | Active | Keep | Action |
|---|----------|--------|--------|------|--------|
| 1 | `/auth/signup` | POST | YES | YES | No change |
| 2 | `/auth/login` | POST | YES | YES | No change |
| 3 | `/auth/forgetPassword` | POST | YES | YES | No change |
| 4 | `/auth/verifyResetCode` | POST | YES | YES | No change |
| 5 | `/auth/resetPassword` | PUT | YES | YES | No change |
| 6 | `/products` | GET | YES | YES | No change |
| 7 | `/products/:id` | GET | YES | YES | No change |
| 8 | `/products` | POST | YES | YES | No change |
| 9 | `/products/:id` | PUT/DELETE | YES | YES | No change |
| 10 | `/products/:id/reviews` | GET/POST | YES | YES | No change |
| 11 | `/gifts` | ALL | YES | YES | No change |
| 12 | `/categories` | ALL | YES | YES | No change |
| 13 | `/categories/:id/subcategories` | GET/POST | YES | YES | No change |
| 14 | `/subcategories` | ALL | YES | YES | No change |
| 15 | `/brands` | ALL | YES | YES | No change |
| 16 | `/banners` | ALL | YES | YES | No change |
| 17 | `/banners/:id/image` | POST | PARTIAL | YES | Keep, low risk |
| 18 | `/footer` | GET/PUT | YES | YES | No change |
| 19 | `/cart` | GET/POST/DELETE | YES | YES | No change |
| 20 | `/cart/:itemId` | PUT/DELETE | YES | YES | No change |
| 21 | `/cart/applyCoupon` | PUT | YES | YES | No change |
| 22 | `/wishlist` | GET/POST | YES | YES | No change |
| 23 | `/wishlist/:productId` | DELETE | YES | YES | No change |
| 24 | `/orders/:cartId` | POST | YES | YES | No change |
| 25 | `/orders/visa/:cartId` | POST | YES | YES | No change |
| 26 | `/orders/user/:userId` | GET | YES | YES | No change |
| 27 | `/orders` | GET | YES | YES | No change |
| 28 | `/orders/:id` | GET/PUT | YES | YES | No change |
| 29 | `/reviews` | GET | YES | YES | No change |
| 30 | `/reviews/:id` | PUT/DELETE | YES | YES | No change |
| 31-38 | `/users/*` | Various | YES | YES | No change |
| 39 | `/coupons` | ALL | YES | YES | No change |
| A | `src/services/api.js` | N/A | NO | NO | Delete |
| B | `src/services/mockData.ts` | N/A | NO | NO | Delete |
| C | `src/data/*.json` (runtime) | N/A | NO | N/A | Keep for seed only |

**Conclusion:** The current backend has zero legacy/dead endpoints. All 39 endpoint groups in `clientApi.ts` and `adminApi.ts` are actively used and have corresponding implementations in the Express backend. The only cleanup needed is removing the two empty deprecated service files (`api.js`, `mockData.ts`).
