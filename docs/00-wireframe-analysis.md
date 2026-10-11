# Wireframe Analysis — ShelfSpace

Source: master prompt Sections 3, 4A, 5, 8. Slides 5-10 are described textually; this document extracts every element, interaction and state from those descriptions and from the design-language mandates.

---

## 1. Screen Inventory

### Screen 1 — Home / Landing (Slide 5)

**Purpose:** Entry point. Displays personalised recommendations, bestsellers and new launches; allows category browsing and filtered search.

**Regions:**
| Region | Description |
|---|---|
| Top bar | Fixed dark bar ~48 px: ShelfSpace wordmark, nav links (My Orders, My Wishlist, My Writers), cart icon with badge, account dropdown |
| Left sidebar | ~180 px fixed vertical category list: All + 19 genre categories |
| Filter row | One line: search input, Language select, Format select, Price Range select, Sort-by select |
| Featured hero strip | Full-width ~320 px, featured book with atmospheric backdrop; Up Next card; progress `01 ---- 04`; prev/next arrows |
| Recommended for You | Horizontal row of book cards |
| Bestsellers this Month | Horizontal row of book cards |
| New Launches | Horizontal row of book cards |
| Footer | Full-width site footer |

**Visible elements:** search input with magnifier, five filter controls, hero headline, hero blurb, two hero fact labels, Up Next thumbnail, Up Next title, progress indicator, circular prev/next buttons, section headings, book cards.

**Book card layout (two-column):** left — 3:4 cover image; right — title (white), "by {Author}" (blue link), two-line muted description (line-clamp 2), format word, genre tags (comma-separated blue links), bold price (Rs.), "Delivery by {date}".

**Interactions:**
- Category click → filters grid, URL updated, no full reload
- Filter changes → updates book list, URL reflects state
- Search → partial-match results
- Hero auto-advances every 6 s, pauses on hover, keyboard-operable
- Prev/Next buttons → change featured item
- "by {Author}" link → Author page (not a separate slide but implied)
- Genre tag click → filtered catalogue
- Cart icon opens cart; badge shows live count

**States:** loading skeleton, empty-results state (no books match), error state with retry.

---

### Screen 2 — Catalogue / Category (Slide 6)

**Purpose:** Browsable, filterable book list for a specific category or search query.

**Regions:** Same top bar, same sidebar, same filter row (all controls active), result grid, pagination, active-filter chips, result count.

**Additional elements:** "Browse by Publisher" control, active-filter chips with individual clear buttons, clear-all link, result count ("Showing 1–12 of 47").

**Interactions:**
- All five filter controls + publisher filter update results
- URL query string reflects every active filter (shareable, back-button works)
- Server-side pagination with page controls
- Clicking a filter chip removes that filter
- Category sidebar highlights active category
- Sort dropdown re-orders results

**States:** loading skeleton for grid, empty state (category has no books), error state.

---

### Screen 3 — Product Detail (Slide 7)

**Purpose:** Full detail view of a single book; add to cart, wishlist, reviews.

**Regions:**
| Region | Description |
|---|---|
| Breadcrumb | `Home / {Category Parent} / {Category} / {Book Title}` |
| Left column | Large cover image; below it a rendered back-cover panel |
| Centre column | Title, author link, short description, publisher link, format, genre tags, price, delivery estimate, Add to Cart, Add to Wishlist, metrics strip |
| Right column | Related Reads — vertical stack of compact book cards |
| Author section (full-width, below fold) | Circular author photo, name, multi-paragraph bio, Follow/Unfollow toggle |
| Reviews section (full-width, below fold) | Left: Leave Your Review form; Right: existing review cards |

**Back-cover panel elements:** pull quote, blurb, "About the Author" line, barcode-style graphic.

**Centre column elements:** title, "by {Author}" (blue link), short description, "Published by: {Publisher}" (blue link), format word, genre tags (blue links), large price (Rs.), "Delivery by {date}", solid blue **Add to Cart** button (cart icon), grey **Add to Wishlist** button (bookmark icon), metrics strip (Language | Rating with filled stars | Sells "{N} copies sold").

**Review form:** textarea with live character counter `0/100`, five-star rating input (interactive), blue **Submit** button with arrow icon.

**Review card:** reviewer name, review body, filled stars.

**Interactions:**
- Add to Cart → header badge increments instantly (optimistic), no reload
- Add to Wishlist → button state toggles
- Follow Author → toggle, reflected in My Writers
- Submit Review → new review appears immediately (optimistic update), counter enforced
- Author link → Author page
- Publisher link → catalogue filtered by publisher
- Genre tag link → filtered catalogue

**States:** loading skeleton for all three columns, empty-reviews state ("Be the first to review"), error state per section.

---

### Screen 4 — Cart and Checkout (Slide 8)

**Purpose:** Review cart items and complete shipping address before payment.

**Regions:**
| Region | Description |
|---|---|
| Heading | "Shopping Cart" |
| Line items strip | Horizontal scroll of cart items |
| Address panel (left) | "Use Saved Address" checkbox; address form |
| Grand Total panel (right) | Order summary with pricing rows and Pay Now |

**Cart line item elements:** cover thumbnail, title, author link, two-line description, format, genre tags, bold price, delivery date, quantity stepper (`1 - +`) in bordered pill.

**Address form (3-column grid):** First Name, Last Name, Address Line 1, Address Line 2, Email, City, Pin, Phone (+91 prefix selector), State, Country (default India). "Use Saved Address" checkbox pre-fills and makes fields read-only.

**Grand Total rows:** Price (N items), Tax (12.36% GST), Delivery Charges, Apply Coupon field + blue Apply button, Discount (appears after coupon), Gift Points control (shows available, applies up to 20% of order), **Total Amount** (bold). Decorative book illustration in panel.

**Footer button:** blue **Pay Now** with card icon.

**Interactions:**
- Quantity `+`/`-` → live recalculation via `/checkout/quote`
- Remove item (quantity to 0 or explicit remove) → item removed
- "Use Saved Address" → fills form, makes it read-only; uncheck to edit
- Pin change → re-fetches delivery estimate
- Apply Coupon → validates code, shows discount or error
- Gift points input → validates cap (20% of order), applies
- Pay Now → creates order, navigates to Payment
- All totals from server, never client-computed

**Validation (client + server):** required fields, email format, 6-digit pin, 10-digit phone.

**States:** empty cart ("Your cart is empty", browse link), loading, address save success toast, coupon applied toast, coupon rejected inline error, insufficient stock inline error.

---

### Screen 5 — Payment (Slide 9)

**Purpose:** Collect payment details and settle the order.

**Regions:**
| Region | Description |
|---|---|
| Backdrop | Full-bleed dark blue illustrated background (scattered books, shapes) |
| Frosted modal | Centred `Complete Payment` panel with glass effect |
| Modal header | "Complete Payment" heading, "Payable Amount: Rs.{total}" right-aligned |
| Left rail | Vertical tabs: Credit Card, Debit Card, UPI, Wallet |
| Right form | Tab-specific form |

**Credit/Debit card form:** Card Number (masked XXXX-XXXX-XXXX-XXXX, Luhn-validated), Name on Card, CVV (3 digits, masked), Expiry (MM/YYYY, future-only). Blue **Pay Now** bottom-right.

**UPI form:** VPA input validated as `name@handle`.

**Wallet form:** shows gift-points balance; pays if sufficient.

**Interactions:**
- Tab switch → form swaps, no navigation
- Pay Now → POST `/payments/initiate`, show spinner, disable button
- Success → navigate to Order Success
- Failure → inline error with retry, no navigation
- Escape key → close modal (return to cart? confirm dialog)
- Focus trap inside modal
- `aria-live` region for payment status

**States:** idle, in-flight (spinner, button disabled), success (navigate away), failure (inline error + retry button), double-submit prevented.

---

### Screen 6 — Order Success (Slide 10)

**Purpose:** Confirm the order and summarise the purchase.

**Regions:**
| Region | Description |
|---|---|
| Backdrop | Same dark blue illustrated backdrop as Payment screen |
| Dark panel | Order summary panel |
| Success indicator | Green circular tick icon |
| Confirmation text | "Your purchase of the following reads is successful" (two lines) |
| Items list | Cards for each purchased book |
| Order number | Displayed prominently |
| Action buttons | Blue **Continue your Shopping** with book icon; "Cancel this order" link |

**Interactions:**
- Continue Shopping → navigate to Home
- Cancel this order → POST `/orders/{orderNumber}/cancel` (only active if within 48 hours of placement)
- If cancellation window has expired, link is greyed out or absent

**States:** cancel link active vs. disabled based on `cancellable_until`.

---

### Screen 7 — My Orders

**Purpose:** Order history with full detail and actions.

**Elements:** order list rows (order number, placed date, items summary, status chip, total). Row expands to: line items with covers, shipment tracking timeline, expected delivery date.

**Actions per row:** **Buy it again** (all line items added to cart), **Cancel order** (only inside 48-hour window with remaining time shown).

**States:** loading, empty state ("No orders yet"), expanded row, cancellation confirmation dialog.

---

### Screen 8 — My Wishlist

**Purpose:** Manage saved books.

**Elements:** book grid; each card has **Move to Cart** and **Remove** actions.

**States:** loading, empty ("Your wishlist is empty"), success toast on move-to-cart.

---

### Screen 9 — My Writers

**Purpose:** Follow tracked authors and their books.

**Elements:** grid of followed-author cards — circular photo, author name, bio snippet, their books as small thumbnails.

**States:** loading, empty ("You haven't followed any authors yet"), unfollow button.

---

### Screen 10 — Login / Register

**Purpose:** Authentication and guest checkout entry.

**Layout:** Split screen — illustration on left, form on right.

**Forms:** Login (email, password, Forgot Password link), Register (first name, last name, email, password, confirm password), Continue as Guest button.

**Interactions:**
- Login → JWT stored, cart session merged into user cart, redirect to previous page
- Register → auto-login after registration
- Continue as Guest → session-based cart, prompted to log in at checkout

**States:** loading (submit spinner), validation errors inline, success redirect, API error toast.

---

## 2. Entity List

| Entity | Justifying Wireframe Element |
|---|---|
| Book | Book card (title, author, price, cover, format, description) |
| Author | "by {Author}" link, Author section in Product Detail, My Writers |
| Publisher | "Published by: {Publisher}" in Product Detail, Browse by Publisher filter |
| Category | Left sidebar, genre tags on cards, breadcrumb |
| User | Login/Register form, account dropdown, Gift Points balance |
| Address | Address form in Cart/Checkout, Use Saved Address checkbox |
| RefreshToken | JWT refresh flow (silent auth, logout revocation) |
| AuthorFollow | Follow toggle in Product Detail, My Writers screen |
| Cart | Cart icon badge, Cart and Checkout screen |
| CartItem | Line items in Cart and Checkout, quantity stepper |
| Order | My Orders screen, Order Success screen, order number |
| OrderItem | Line items on Order Success, expanded My Orders row |
| Coupon | Apply Coupon in Grand Total panel |
| Payment | Payment screen, payment method tabs, masked card last-4 |
| WalletTransaction | Gift Points control (balance, earn on delivery) |
| Shipment | Tracking timeline in My Orders |
| ShippingRate | Delivery estimate in book card and checkout, pin-based |
| Review | Reviews section in Product Detail, star rating |
| Wishlist | My Wishlist screen |
| WishlistItem | Book cards in My Wishlist |

---

## 3. Feature List

| Feature | Source |
|---|---|
| Search (partial, case-insensitive, title/author/publisher) | Filter row search input |
| Filter by language | Language select |
| Filter by format | Format select |
| Filter by price range | Price Range select |
| Filter by publisher | Browse by Publisher (Catalogue) |
| Filter by category | Left sidebar |
| Sort (relevance, price asc/desc, newest, best rated) | Sort-by select |
| Server-side pagination | Catalogue grid, result count |
| URL-reflected filters (shareable, back-button) | Catalogue screen |
| Featured hero strip with auto-advance | Home hero strip |
| Add to cart | Add to Cart button, quantity stepper |
| Cart badge live update | Cart icon in top bar |
| Quantity stepper | Cart line item |
| Remove from cart | Quantity to 0, or explicit remove |
| Saved address pre-fill | Use Saved Address checkbox |
| Coupon apply | Apply Coupon input in Grand Total |
| Gift-points redeem (cap 20%) | Gift Points control |
| Tax computation (12.36% GST) | Grand Total panel |
| Delivery estimate by pin | "Delivery by {date}" on card and checkout |
| Server-side price quote | `/checkout/quote` single source of truth |
| Payment — Credit/Debit card | Card tab in Payment modal |
| Payment — UPI | UPI tab |
| Payment — Wallet/Gift Points | Wallet tab |
| Order placement | Pay Now button |
| Idempotent order/payment creation | Idempotency-Key header |
| Order success screen | Order Success screen |
| Order history | My Orders screen |
| Buy it again | My Orders action |
| Cancel within 48 hours | Cancel link on Success and in My Orders |
| Stock reservation on order | Checkout flow |
| Stock restore on cancellation | Cancel order action |
| Refund on cancellation | Wallet credit on cancel |
| Gift-points earn on delivery (2%) | Wallet, My Orders |
| Wishlist | My Wishlist screen |
| Add to / remove from wishlist | Product Detail buttons |
| Move wishlist item to cart | My Wishlist |
| Follow author | Product Detail, My Writers |
| Reviews (submit, display) | Product Detail reviews section |
| Personalised recommendations | Recommended for You section |
| Bestsellers | Bestsellers section |
| New Launches | New Launches section |
| Related Reads (cross-sell) | Product Detail right column |
| Guest checkout | Continue as Guest button |
| Cart merge on login | Guest → logged-in transition |
| Dark/light theme toggle | Account dropdown |
| Persisted theme (no FOUC) | CSS variable system |
| Responsive layout (1440, 1024, 768, 390) | All screens |
| Skeleton loading states | Every list/detail screen |
| Empty states | All lists |
| Error states with retry | All data-fetching screens |
| Toast notifications | Every mutation |
| Accessibility (WCAG AA) | Focus rings, aria-labels, modals |
| FOUC prevention | Theme persistence via `localStorage` before React mounts |

---

## 4. Traceability Table

| Wireframe Element | API Endpoint | DB Table.Column |
|---|---|---|
| Book card (title, price, cover) | `GET /books` | `books.title`, `books.price`, `books.cover_image_url` |
| Book card (author link) | `GET /books`, `GET /authors/{slug}` | `authors.name`, `authors.slug` |
| Book card (genre tags) | `GET /books` | `categories.name` via `book_categories` |
| Book card (format) | `GET /books` | `books.format` |
| Book card (delivery date) | `GET /shipping/estimate?pin=` | `shipping_rates.eta_days` |
| Category sidebar | `GET /categories` | `categories.id`, `categories.name`, `categories.slug`, `categories.parent_id` |
| Search input | `GET /books?q=` | `books.title`, `authors.name`, `publishers.name` (pg_trgm) |
| Language filter | `GET /books?language=` | `books.language` |
| Format filter | `GET /books?format=` | `books.format` |
| Price range filter | `GET /books?minPrice=&maxPrice=` | `books.price` |
| Sort-by control | `GET /books?sort=` | `books.price`, `books.published_date`, `books.average_rating` |
| Browse by Publisher | `GET /books?publisherId=`, `GET /publishers` | `publishers.id`, `publishers.name` |
| Featured hero strip | `GET /recommendations/bestsellers` | `books.copies_sold`, `books.average_rating` |
| Recommended for You | `GET /recommendations/for-me` | `order_items.book_id`, `books.average_rating` |
| New Launches | `GET /recommendations/new-launches` | `books.published_date` |
| Product detail — title | `GET /books/{slug}` | `books.title` |
| Product detail — description | `GET /books/{slug}` | `books.description`, `books.long_description` |
| Product detail — pull quote | `GET /books/{slug}` | `books.pull_quote` |
| Product detail — publisher link | `GET /books/{slug}` | `publishers.name`, `publishers.id` |
| Product detail — metrics strip | `GET /books/{slug}` | `books.language`, `books.average_rating`, `books.copies_sold` |
| Related Reads | `GET /books/{id}/related` | `book_related`, category fallback |
| Add to Cart button | `POST /cart/items` | `cart_items.book_id`, `cart_items.quantity` |
| Cart badge count | `GET /cart` | `cart_items.quantity` (aggregated) |
| Wishlist button | `POST /wishlist/items`, `DELETE /wishlist/items/{bookId}` | `wishlist_items.book_id` |
| Follow Author toggle | `POST /authors/{id}/follow`, `DELETE /authors/{id}/follow` | `author_follows.user_id`, `author_follows.author_id` |
| Review textarea | `POST /books/{id}/reviews` | `reviews.body`, `reviews.rating` |
| Review counter 0/100 | client-side (max_length backed by `reviews.body` column) | `reviews.body` varchar(100) |
| Review list | `GET /books/{id}/reviews` | `reviews.*` |
| Quantity stepper | `PATCH /cart/items/{itemId}` | `cart_items.quantity` |
| Use Saved Address | `GET /addresses` | `addresses.*` |
| Address form | `POST /addresses`, `PUT /addresses/{id}` | `addresses.*` |
| Grand Total — price | `POST /checkout/quote` | `cart_items.unit_price_snapshot` |
| Grand Total — tax | `POST /checkout/quote` | computed (12.36%) |
| Grand Total — delivery | `GET /shipping/estimate?pin=` → included in quote | `shipping_rates.base_rate`, `shipping_rates.free_above_amount` |
| Apply Coupon | `POST /coupons/validate`, included in quote | `coupons.*` |
| Gift Points control | `POST /checkout/quote` (points parameter) | `users.gift_points`, `wallet_transactions` |
| Pay Now button | `POST /orders`, then `POST /payments/initiate` | `orders.*`, `payments.*` |
| Payment — card fields | `POST /payments/initiate` | `payments.card_last4`, `payments.masked_reference` |
| Payment — UPI VPA | `POST /payments/initiate` | `payments.masked_reference` |
| Payment — wallet | `POST /payments/initiate` | `wallet_transactions`, `users.gift_points` |
| Order success — item list | `GET /orders/{orderNumber}` | `order_items.*` |
| Order success — order number | `GET /orders/{orderNumber}` | `orders.order_number` |
| Cancel order link | `POST /orders/{orderNumber}/cancel` | `orders.cancellable_until`, `orders.status` |
| My Orders list | `GET /orders` | `orders.*` |
| My Orders — tracking | `GET /shipments/{orderNumber}` | `shipments.*` |
| Buy it again | `POST /orders/{orderNumber}/reorder` → `POST /cart/items` (multiple) | `order_items.book_id` |
| My Wishlist grid | `GET /wishlist` | `wishlist_items.*` |
| Move to Cart | `POST /cart/items` | `cart_items.*` |
| My Writers | `GET /authors/followed` | `author_follows.*`, `authors.*` |
| Login form | `POST /auth/login` | `users.email`, `users.password_hash` |
| Register form | `POST /auth/register` | `users.*` |
| Continue as Guest | session key in cookie/header | `carts.session_key` |
| Cart merge on login | `POST /cart/merge` | `cart_items.*` |
| Theme toggle | `localStorage` (client only) | — |
| Account dropdown — Gift Points balance | `GET /auth/me` | `users.gift_points` |

**Gaps identified and resolved:**
- `books.accent_colour` needed for generated backdrop — added as column on `books`.
- `orders.cancellable_until` needed to surface cancel deadline in UI — added as computed column (set to `placed_at + 48h` at order creation).
- Author portrait URL needed for My Writers — `authors.photo_url` added.
- Author city needed for bio enrichment — `authors.city` added.

---

## 5. Assumptions

| Ambiguity | Decision |
|---|---|
| PPT slideshow not available as a file | Treat Section 5 textual wireframe descriptions and Section 4A design references as the canonical source of truth. |
| "Continue as Guest" checkout | Guest cart uses a `session_key` UUID stored in a cookie; merged into user cart on login. |
| "Wallet" payment tab | Synonymous with Gift Points; shows gift-points balance and deducts on payment. |
| Recommendation algorithm for fresh accounts | Return highest-rated in-stock books not in cart; not random. |
| "Buy it again" action | Adds all original line items (with current price, not historical) to the active cart, respecting available stock. |
| Review max-length server enforcement | Backend validates `body.length <= 100` and returns 400 with a `violations` entry. |
| Cancellation window | Calculated at order creation as `placed_at + 48 hours`, stored as `cancellable_until`, never re-derived from current time. |
| Tax rate | Fixed 12.36% GST applied on discounted subtotal before delivery charge. |
| Gift-points cap | Hard cap: `min(available_points, floor(discounted_subtotal * 0.20))`. |
| Free shipping threshold | Configurable per `shipping_rates.free_above_amount`; default Rs.500. |
| UPI validation | Pattern `^[a-zA-Z0-9._-]{2,256}@[a-zA-Z]{2,64}$`. |
| Luhn validation | Client-side only; server stores only last 4 digits, never the full number. |
| "Up Next" in hero | Cycles through the top 4 bestsellers; state held in React context. |
| Author photos | Generated locally as SVG initials-on-colour for all seed authors. |
| Book covers | Generated by `scripts/generate-covers.mjs`; flat-colour typographic SVGs. |
| Cloud deployment | AWS selected (App Runner + RDS + S3/CloudFront); marked "not executed" if no credentials. |
| Font hosting | `@fontsource` packages installed via npm; no CDN at runtime. |
| Debit card form | Identical to credit card form, different `method` value sent to API. |
| "FREESHIP" coupon | Sets `delivery_charge = 0`; computed inside `/checkout/quote`. |
| `idempotency_key` source | Generated UUID v4 by the client, sent as `Idempotency-Key` header on POST `/orders` and POST `/payments/initiate`. |
