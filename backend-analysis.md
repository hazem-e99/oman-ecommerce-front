# Backend Analysis

## Frontend Routes/Pages

- `/` home: loads banners, categories, products, best sellers, cart/wishlist state.
- `/products`: product listing with category, search, subcategory grouping, best seller flags.
- `/products/[id]`: product details, related products, cart, wishlist, reviews.
- `/gifts/[id]`: gift details using product detail component with gift mode.
- `/categories`: currently renders a gifts listing; route name and content do not match.
- `/brands`: brand grid and navigation to `/products?brand=:id`.
- `/wishlist`: protected wishlist list.
- `/cart`: protected cart, quantity update/remove/clear, inline checkout/order creation.
- `/checkout`: protected checkout, coupon, cash order, card handoff.
- `/payment`, `/payment/visa`, `/payment/success`, `/payment/cancel`: payment selection and mock card flow.
- `/orders`: protected customer orders, currently calls an external legacy Routemisr URL and falls back to mock data.
- `/reviews`: public reviews listing/statistics.
- `/login`, `/register`, `/forgot-password`, `/verify-reset-code`, `/reset-password`: auth and password reset.
- `/admin`: dashboard stats from products/orders/users.
- `/admin/products`, `/admin/gifts`, `/admin/categories`, `/admin/subcategories`, `/admin/brands`, `/admin/banners`, `/admin/footer`, `/admin/users`, `/admin/orders`, `/admin/reviews`, `/admin/recommended`: admin CRUD/management.
- `/admin/navbar`, `/admin/services`, `/admin/translations`: localStorage-only admin configuration; no backend requirement found.

## Existing API Calls Table

| Feature | Method | Endpoint | Request body / query params | Expected response | File path |
|---|---:|---|---|---|---|
| Products list/filter | GET | `/products` | query: `category`, `brand`, `search`, `bestSeller`, `limit` | `{status,data:[Product]}` | `src/services/clientApi.ts`, `src/components/HomePageContent.tsx`, `src/app/products/page.tsx` |
| Product details | GET | `/products/:id` | none | `{status,data:Product}` | `src/services/clientApi.ts`, `src/app/products/[id]/page.tsx`, `src/components/ProductDetailContent.tsx` |
| Product create | POST | `/products` | multipart or JSON: `title`, `description`, `price`, `priceAfterDiscount`, `couponCode`, `quantity`, `category`, `brand`, `subCategories`, `bestSeller`, `imageCover`, `images` | `{status,data:Product}` | `src/services/adminApi.ts`, `src/app/admin/products/page.tsx`, `src/components/admin/ProductForm.tsx` |
| Product update | PUT | `/products/:id` | same as create, partial | `{status,data:Product}` | `src/services/adminApi.ts`, `src/app/admin/products/page.tsx`, `src/app/admin/recommended/page.tsx` |
| Product delete | DELETE | `/products/:id` | none | empty or `{status}` | `src/services/adminApi.ts`, `src/app/admin/products/page.tsx` |
| Gifts list | GET | `/gifts` | query: `search`, `limit` possible | `{status,data:[Gift]}` | `src/services/clientApi.ts`, `src/app/categories/page.tsx`, `src/app/admin/gifts/page.tsx` |
| Gift details | GET | `/gifts/:id` | none | `{status,data:Gift}` | `src/services/clientApi.ts`, `src/app/gifts/[id]/page.tsx`, `src/components/ProductDetailContent.tsx` |
| Gift create/update/delete | POST/PUT/DELETE | `/gifts`, `/gifts/:id` | product-like multipart body; price forced to `0` | `{status,data:Gift}` | `src/services/adminApi.ts`, `src/app/admin/gifts/page.tsx` |
| Categories | GET | `/categories`, `/categories/:id` | none | `{status,data:[Category]}` or `{status,data:Category}` | `src/services/clientApi.ts`, `src/components/CategoriesBar.tsx`, admin pages |
| Category CRUD | POST/PUT/DELETE | `/categories`, `/categories/:id` | multipart: `name`, `image` | `{status,data:Category}` | `src/services/adminApi.ts`, `src/app/admin/categories/page.tsx` |
| Subcategories | GET | `/subcategories`, `/subcategories/:id`, `/categories/:id/subcategories` | none | `{status,data:[Subcategory]}` | `src/services/clientApi.ts`, `src/app/products/page.tsx`, admin pages |
| Subcategory CRUD | POST/PUT/DELETE | `/subcategories`, `/subcategories/:id`, `/categories/:id/subcategories` | JSON: `name`, `category` | `{status,data:Subcategory}` | `src/services/adminApi.ts`, `src/components/admin/SubcategoryForm.tsx` |
| Brands | GET | `/brands`, `/brands/:id` | none | `{status,data:[Brand]}` | `src/services/clientApi.ts`, `src/app/brands/page.tsx`, admin pages |
| Brand CRUD | POST/PUT/DELETE | `/brands`, `/brands/:id` | multipart: `name`, `image` | `{status,data:Brand}` | `src/services/adminApi.ts`, `src/app/admin/brands/page.tsx` |
| Banners | GET | `/banners`, `/banners/:id` | none | `{status,data:[{_id,name,images,link}]}` | `src/services/clientApi.ts`, `src/components/Slider.tsx`, `src/app/admin/banners/page.tsx` |
| Banner CRUD/image | POST/PUT/DELETE/POST | `/banners`, `/banners/:id`, `/banners/:id/image` | multipart: `name`, `link`, `isActive`, `image` | `{status,data:Banner}` | `src/services/adminApi.ts`, `src/app/admin/banners/page.tsx` |
| Footer settings | GET/PUT | `/footer` | footer settings JSON | `{status,data:FooterSettings}` | `src/services/clientApi.ts`, `src/components/Footer.tsx`, `src/app/admin/footer/page.tsx` |
| Register | POST | `/auth/signup` | `{name,email,password,passwordConfirm,phone}` | `{status,token,data:{user}}` | `src/services/clientApi.ts`, `src/components/AuthProvider.tsx`, `src/components/RegisterForm.tsx` |
| Login | POST | `/auth/login` | `{email,password}` | `{status,token,data:{user}}` | `src/services/clientApi.ts`, `src/components/AuthProvider.tsx`, `src/components/LoginForm.tsx` |
| Forgot password | POST | `/auth/forgetPassword` | `{email}` | `{status,message}` | `src/services/clientApi.ts`, `src/app/forgot-password/page.tsx` |
| Verify reset code | POST | `/auth/verifyResetCode` | `{resetCode}` | `{status,message}` | `src/services/clientApi.ts`, `src/app/verify-reset-code/page.tsx` |
| Reset password | PUT | `/auth/resetPassword` | `{email,newPassword}` | `{status,token?,data?}` | `src/services/clientApi.ts`, `src/app/reset-password/page.tsx` |
| Wishlist | GET/POST/DELETE | `/wishlist`, `/wishlist/:productId` | POST `{productId}`; Bearer token | `{status,data:[Product]}` | `src/services/clientApi.ts`, `src/components/WishlistProvider.tsx`, `src/app/wishlist/page.tsx` |
| Cart | GET/POST/PUT/DELETE | `/cart`, `/cart/:itemId` | POST `{productId}` or `{giftId}`; PUT `{quantity}`; Bearer token | `{status,data:{_id,cartItems,totalCartPrice,totalPriceAfterDiscount?}}` | `src/services/clientApi.ts`, `src/components/CartProvider.tsx`, cart/checkout/payment pages |
| Apply coupon | PUT | `/cart/applyCoupon` | `{coupon}`; Bearer token | cart response with `totalPriceAfterDiscount` | `src/services/clientApi.ts`, `src/components/CartProvider.tsx`, `src/app/checkout/page.tsx` |
| Cash order | POST | `/orders/:cartId` | `{shippingAddress}`; Bearer token | `{status,data:Order}` | `src/services/clientApi.ts`, checkout/payment/cart pages |
| Visa order | POST | `/orders/visa/:cartId` | `{shippingAddress,cardDetails}`; Bearer token | `{status,data:Order}` | `src/services/clientApi.ts`, `src/app/payment/visa/page.tsx`, `src/app/cart/page.tsx` |
| Orders admin/customer | GET/PUT | `/orders`, `/orders/:id`, `/orders/user/:userId` | PUT `{orderStatus}`; Bearer for private | `{status,data:[Order]}` or `{status,data:Order}` | `src/services/adminApi.ts`, admin orders, `src/services/clientApi.ts` |
| Reviews | GET/POST/PUT/DELETE | `/reviews`, `/reviews/:id`, `/products/:productId/reviews` | POST/PUT `{rating,title}`; Bearer for mutation | `{status,data:[Review]}` or `{status,data:Review}` | `src/services/clientApi.ts`, `src/components/ProductDetailContent.tsx`, reviews/admin pages |
| Users/profile | GET/PUT/DELETE | `/users`, `/users/:id`, `/users/getMe`, `/users/updateMyData`, `/users/changeMyPassword`, `/users/deactivateMyAccount`, `/users/changePassword/:id` | user/profile/password payloads | `{status,data:User}`, token on password change | `src/services/clientApi.ts`, `src/services/adminApi.ts`, admin users |
| Coupons admin | GET/POST/PUT/DELETE | `/coupons`, `/coupons/:id` | `{name,expire,discount}` | `{status,data:Coupon}` | `src/services/adminApi.ts`; no active admin page found, but cart coupon requires coupon data |

## Required MongoDB Models

- `User`: name, firstName, lastName, email, password, phone, addresses/address, gender, birthDate, role, avatar/profileImage, active, reset code fields, timestamps.
- `Product`: string `_id`, title/name, description, price, priceAfterDiscount, couponCode, category, brand, subcategory/subCategories, imageCover/image, images, quantity/stock, ratingsAverage, ratingsQuantity, sold, bestSeller/isRecommended, patternType, isGift, timestamps.
- `Category`: string `_id`, name, slug, image, timestamps.
- `Brand`: string `_id`, name, slug, image, timestamps.
- `Subcategory`: string `_id`, name, slug, image, category, parent, timestamps.
- `Banner`: name, images, link, isActive, timestamps.
- `Footer`: singleton site settings, translations, links.
- `Cart`: user, cartItems with product or gift, count/quantity, price, totalCartPrice, totalPriceAfterDiscount, appliedCoupon.
- `Wishlist`: user, products.
- `Order`: user, cartItems, shippingAddress, paymentMethod, paymentMethodType, paymentStatus/isPaid, orderStatus/isDelivered, deliveryMethod, totalOrderPrice, timestamps.
- `Review`: user, product, rating, title/comment, timestamps.
- `Coupon`: name/code, expire, discount, timestamps.

## Required Backend Endpoints

- Public catalog: `/api/products`, `/api/products/:id`, `/api/gifts`, `/api/gifts/:id`, `/api/categories`, `/api/categories/:id`, `/api/subcategories`, `/api/subcategories/:id`, `/api/categories/:id/subcategories`, `/api/brands`, `/api/brands/:id`, `/api/banners`, `/api/footer`, `/api/reviews`, `/api/products/:productId/reviews`.
- Auth: `/api/auth/signup`, `/api/auth/login`, `/api/auth/forgetPassword`, `/api/auth/verifyResetCode`, `/api/auth/resetPassword`.
- Private user: `/api/wishlist`, `/api/wishlist/:productId`, `/api/cart`, `/api/cart/:itemId`, `/api/cart/applyCoupon`, `/api/orders/:cartId`, `/api/orders/visa/:cartId`, `/api/orders/user/:userId`, `/api/users/getMe`, `/api/users/updateMyData`, `/api/users/changeMyPassword`, `/api/users/deactivateMyAccount`, review create/update/delete.
- Admin: CRUD for products, gifts, categories, subcategories, brands, banners, users, orders, reviews, coupons, footer.

## Auth/Token and Storage

- Frontend stores JWT in `localStorage.token` and current user JSON in `localStorage.user`.
- Private calls send `Authorization: Bearer <token>`.
- Expired/invalid tokens clear `token`/`user` and redirect to `/login?session_expired=1&redirect=...`.
- Admin access is frontend-guarded by `user.role === "admin"` and must be backend-enforced too.
- Other localStorage keys: `resetEmail`, `admin_navbar_config`, `admin_translations`, `admin_services`, `hidden_products`, language cache.

## Static/Mock/Local Data

- `src/data/products.json`, `categories.json`, `subcategories.json`, `brands.json`, `gifts.json`, `orders.json`, `users.json` are legacy local data sources. Active frontend imports do not use them directly except old Next API routes.
- `src/app/api/admin/*` and `src/app/api/auth/local/*` are local mock API implementations backed by those JSON files.
- `src/services/localAuth.ts` and `src/data/adminCredentials.ts` are local admin auth remnants and are not actively imported by login flow.
- `src/services/mockData.ts` is already deprecated/empty.

## Forms and Validation Rules

- Register: required name, phone, email, password, rePassword; password match; min password length 6.
- Login: required email and password.
- Forgot password: required valid email.
- Verify reset: required 6-character code.
- Reset password: required email, newPassword, confirmPassword; match and min length 6.
- Checkout/payment: details/phone/city required for delivery; card number basic length; CVV max 3 in UI.
- Product admin: title and description required; product price > 0; discount price > 0 and <= price; quantity >= 0; category required when categories exist; brand required for non-gifts; cover image required on create.
- Gift admin: title required; description min 20; quantity >= 0; cover image required on create; price forced to 0.
- Category/brand admin: name and image required on create.
- Subcategory admin: name and category required.
- User admin: name/email required, valid email, password required on create and min 6, role selectable.
- Banner admin: name and image required on create.
- Footer admin: mostly optional free-text settings.
- Review form: rating 1-5 and non-empty title/comment.

## Legacy API Audit

| Endpoint URL | Files where it appears | Actively used? | Deprecated? | Remove? | Replace? | Reason |
|---|---|---:|---:|---:|---:|---|
| `http://localhost:8000/api/v1/:path*` rewrite | `next.config.mjs` | Yes as transport | Yes | Yes | `http://localhost:5000/api/:path*` or direct base URL | Old backend port/version; target backend is `/api` on port 5000. |
| `http://localhost:8000/api/v1` default | `src/services/clientApi.ts`, `src/lib/media.ts`, `src/app/admin/banners/page.tsx` | Yes | Yes | Yes | `http://localhost:5000/api` | Old backend architecture. |
| `https://ecommerce.routemisr.com/api/v1/orders/user` | `src/app/orders/page.tsx` | Yes | Yes | Yes | `/orders/user/me` or `/orders/user/:id` | External legacy order API ignores current backend and falls back to mock data. |
| `/api/admin/orders` | `src/app/cart/page.tsx`, `src/app/api/admin/orders/*` | Partially | Yes | Yes | `/orders/:cartId` and `/orders` admin | Next local JSON API duplicates backend order flow. |
| `/api/admin/*` Next route handlers | `src/app/api/admin/**` | Not via `adminApi` after backend base is updated | Yes | Yes | Real Express `/api/*` endpoints | Mock/local JSON backend inside frontend project. |
| `/api/auth/local/login`, `/api/auth/local/register` | `src/app/api/auth/local/**` | No active imports | Yes | Yes | `/auth/login`, `/auth/signup` | Local auth was replaced by `clientApi` auth. |
| `local_admin_token_*` logic | `src/services/localAuth.ts`, `src/services/clientApi.ts`, cart/order fallback logic | Partially defensive only | Yes | Yes where safe | Real JWT admin login | Mock admin token bypasses real private APIs. |
| `createMockVisaOrder` | `src/services/clientApi.ts`, `src/app/payment/visa/page.tsx` | Previously active | Yes | Replace | `/orders/visa/:cartId` | Payment page used to bypass the real Visa endpoint with a local mock order. |
| `/orders/checkout-session/:cartId` / `createCheckoutSession` | `src/services/clientApi.ts`, checkout/payment imports | No active flow after scan; imports were unused | Yes | Yes | `/orders/visa/:cartId` | Frontend uses local Visa page instead of external checkout session flow. |
| `createCart` | `src/services/clientApi.ts` | No active imports found | Yes | Yes | none | Cart is created automatically by add-to-cart. |
| `/banners/:id/image` | `src/services/adminApi.ts` | No active UI call found | No | No | Keep | Useful admin upload endpoint, small and compatible. |
| `/coupons` CRUD | `src/services/adminApi.ts` | No active admin page found | Partially | No | Keep minimal | Coupon model is needed for cart coupon application; CRUD may support future/admin service. |
| `src/data/*.json` | `src/app/api/**`, seed source | Not active after backend integration | Legacy | Do not use at runtime | Seed data only | Product/category/subcategory/order examples are useful for backend seed conversion. |

## Unclear or Missing Requirements

- `/categories` route currently displays gifts. This appears to be a route/content mismatch.
- Visa/card payment is mock-only in the frontend; backend can create a paid order but no real payment gateway is configured.
- Admin navbar/services/translations remain localStorage-only; no active backend calls exist.
- Product `brand` is required by the admin form for products, but existing seed products often have an empty brand and `brands.json` is empty.
- The UI uses both `bestSeller` and `isRecommended`; backend should keep both fields synchronized enough for compatibility.
- Product subcategory naming varies: `subcategory`, `subCategories`, and `subCategories[0]` are all referenced.
