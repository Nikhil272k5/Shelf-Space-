# Demo Script & User Journeys — ShelfSpace

This script provides step-by-step instructions to demonstrate all key features of the application.

## Demo Persona: Priya Sharma (`priya@example.com` / `Priya@123`)

---

## Journey 1: Discovery & Filtering

1. Open `http://localhost:5173`.
2. Notice the **Featured Read Hero Strip** auto-advancing across curated titles.
3. In the top filter bar:
   - Type `"monsoon"` into search.
   - Change Format to `Paperback`.
   - Observe URL updates automatically with shareable parameters.
4. Click on a category in the left sidebar (e.g. `Fiction` -> `Historical Fiction`).
5. Notice active filter chips and the single-click chip removal.

---

## Journey 2: Book Detail & Social Features

1. Click on any book card to open its detail page.
2. Review the 3-column layout:
   - **Left:** High-resolution cover with rendered back-cover excerpt and barcode.
   - **Centre:** Book metadata, format pill, pricing with discount badge, and pincode checker.
   - **Right:** Related reads stack.
3. Test Pincode Estimator: Enter `560001` and click Check to get live delivery estimate.
4. Click **Add to Wishlist** and observe the heart icon state toggle.
5. Scroll down to the **Author Profile** section and click **Follow Author**.
6. In the **Reviews** section, pick 5 stars, write a quick review, and click **Submit Review**.

---

## Journey 3: Cart, Quote & Checkout

1. Click **Add to Cart** on the book page. Notice the cart badge incrementing instantly.
2. Click the Cart icon in the top header.
3. On the **Cart & Checkout** screen:
   - Adjust quantities using the `+` / `-` stepper and watch the line totals update.
   - Check **Use Saved Address** to pre-fill Priya's address.
   - Enter coupon code `WELCOME100` and click Apply.
   - Observe breakdown of GST (12.36%), delivery charge, and discount.
4. Click **Proceed to Payment**.

---

## Journey 4: Payment & Order Success

1. The glassmorphism **Complete Payment** modal appears.
2. Select **Credit Card** tab:
   - Enter `4000 0000 0000 0001` (Success card).
   - Enter any name, future expiry `12/2028`, and CVV `123`.
3. Click **Pay Now**.
4. The **Order Success** page confirms the purchase with order number `BW-2026-XXXXXX`.
5. Notice the option to **Cancel this order** (active for 48 hours).

---

## Journey 5: Account History & Followed Writers

1. Click on user avatar -> **My Orders** to see order history and shipment tracking.
2. Click user avatar -> **My Wishlist** to see saved items and move them to cart.
3. Click user avatar -> **My Writers** to view followed authors and their published works.
