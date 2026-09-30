-- Enable trigram extension for full-text search
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- ─── Member ──────────────────────────────────────────────────────────────────

CREATE TABLE users (
    id            BIGSERIAL PRIMARY KEY,
    email         VARCHAR(254) NOT NULL,
    password_hash VARCHAR(72)  NOT NULL,
    first_name    VARCHAR(100) NOT NULL,
    last_name     VARCHAR(100) NOT NULL,
    phone         VARCHAR(15),
    role          VARCHAR(20)  NOT NULL DEFAULT 'CUSTOMER'
                      CHECK (role IN ('GUEST','CUSTOMER','ADMIN')),
    gift_points   INT          NOT NULL DEFAULT 0 CHECK (gift_points >= 0),
    is_active     BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    CONSTRAINT users_email_uk UNIQUE (email)
);

CREATE INDEX users_email_idx ON users (email);

CREATE TABLE addresses (
    id         BIGSERIAL PRIMARY KEY,
    user_id    BIGINT       NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    line1      VARCHAR(255) NOT NULL,
    line2      VARCHAR(255),
    city       VARCHAR(100) NOT NULL,
    state      VARCHAR(100) NOT NULL,
    pin        VARCHAR(10)  NOT NULL,
    country    VARCHAR(100) NOT NULL DEFAULT 'India',
    is_default BOOLEAN      NOT NULL DEFAULT FALSE,
    label      VARCHAR(50)
);

CREATE INDEX addresses_user_id_idx ON addresses (user_id);

CREATE TABLE refresh_tokens (
    id         BIGSERIAL PRIMARY KEY,
    user_id    BIGINT      NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash VARCHAR(64) NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL,
    revoked    BOOLEAN     NOT NULL DEFAULT FALSE,
    CONSTRAINT refresh_tokens_hash_uk UNIQUE (token_hash)
);

CREATE INDEX refresh_tokens_token_hash_idx ON refresh_tokens (token_hash);
CREATE INDEX refresh_tokens_user_id_idx    ON refresh_tokens (user_id);

-- ─── Catalog ─────────────────────────────────────────────────────────────────

CREATE TABLE categories (
    id         BIGSERIAL PRIMARY KEY,
    name       VARCHAR(100) NOT NULL,
    slug       VARCHAR(120) NOT NULL,
    parent_id  BIGINT REFERENCES categories(id) ON DELETE SET NULL,
    sort_order INT          NOT NULL DEFAULT 0,
    CONSTRAINT categories_slug_uk UNIQUE (slug)
);

CREATE INDEX categories_parent_id_idx ON categories (parent_id);

CREATE TABLE authors (
    id        BIGSERIAL PRIMARY KEY,
    name      VARCHAR(200) NOT NULL,
    slug      VARCHAR(220) NOT NULL,
    bio       TEXT,
    photo_url VARCHAR(500),
    city      VARCHAR(100),
    CONSTRAINT authors_slug_uk UNIQUE (slug)
);

CREATE TABLE publishers (
    id   BIGSERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL
);

CREATE TABLE books (
    id               BIGSERIAL PRIMARY KEY,
    title            VARCHAR(500) NOT NULL,
    slug             VARCHAR(520) NOT NULL,
    author_id        BIGINT       NOT NULL REFERENCES authors(id),
    publisher_id     BIGINT       NOT NULL REFERENCES publishers(id),
    description      TEXT         NOT NULL,
    long_description TEXT,
    pull_quote       TEXT,
    isbn             VARCHAR(20),
    language         VARCHAR(50)  NOT NULL DEFAULT 'English',
    format           VARCHAR(20)  NOT NULL CHECK (format IN ('PAPERBACK','HARDCOVER','EBOOK')),
    price            NUMERIC(10,2) NOT NULL,
    mrp              NUMERIC(10,2) NOT NULL,
    cover_image_url  VARCHAR(500),
    accent_colour    VARCHAR(7),
    stock_quantity   INT           NOT NULL DEFAULT 0 CHECK (stock_quantity >= 0),
    copies_sold      INT           NOT NULL DEFAULT 0 CHECK (copies_sold >= 0),
    average_rating   NUMERIC(3,1)  NOT NULL DEFAULT 0.0
                         CHECK (average_rating >= 0 AND average_rating <= 5),
    published_date   DATE,
    is_active        BOOLEAN       NOT NULL DEFAULT TRUE,
    created_at       TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    updated_at       TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    CONSTRAINT books_slug_uk UNIQUE (slug)
);

CREATE INDEX books_author_id_idx       ON books (author_id);
CREATE INDEX books_publisher_id_idx    ON books (publisher_id);
CREATE INDEX books_format_idx          ON books (format);
CREATE INDEX books_language_idx        ON books (language);
CREATE INDEX books_price_idx           ON books (price);
CREATE INDEX books_published_date_idx  ON books (published_date DESC);
CREATE INDEX books_average_rating_idx  ON books (average_rating DESC);
CREATE INDEX books_copies_sold_idx     ON books (copies_sold DESC);
CREATE INDEX books_is_active_idx       ON books (is_active) WHERE is_active = TRUE;
CREATE INDEX books_title_trgm_idx      ON books USING GIN (title gin_trgm_ops);

CREATE TABLE book_categories (
    book_id     BIGINT NOT NULL REFERENCES books(id)      ON DELETE CASCADE,
    category_id BIGINT NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
    PRIMARY KEY (book_id, category_id)
);

CREATE TABLE book_related (
    book_id         BIGINT NOT NULL REFERENCES books(id) ON DELETE CASCADE,
    related_book_id BIGINT NOT NULL REFERENCES books(id) ON DELETE CASCADE,
    PRIMARY KEY (book_id, related_book_id),
    CHECK (book_id <> related_book_id)
);

-- ─── Cart ─────────────────────────────────────────────────────────────────────

CREATE TABLE carts (
    id          BIGSERIAL PRIMARY KEY,
    user_id     BIGINT      REFERENCES users(id) ON DELETE CASCADE,
    session_key VARCHAR(36) NOT NULL,
    status      VARCHAR(20) NOT NULL DEFAULT 'ACTIVE'
                    CHECK (status IN ('ACTIVE','MERGED','ABANDONED')),
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT carts_session_key_uk UNIQUE (session_key)
);

CREATE INDEX carts_user_id_idx     ON carts (user_id);
CREATE INDEX carts_session_key_idx ON carts (session_key);

CREATE TABLE cart_items (
    id                   BIGSERIAL PRIMARY KEY,
    cart_id              BIGINT        NOT NULL REFERENCES carts(id) ON DELETE CASCADE,
    book_id              BIGINT        NOT NULL REFERENCES books(id),
    quantity             INT           NOT NULL CHECK (quantity > 0),
    unit_price_snapshot  NUMERIC(10,2) NOT NULL,
    added_at             TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    CONSTRAINT cart_items_cart_book_uk UNIQUE (cart_id, book_id)
);

CREATE INDEX cart_items_cart_id_idx ON cart_items (cart_id);

-- ─── Order ────────────────────────────────────────────────────────────────────

CREATE TABLE orders (
    id                   BIGSERIAL PRIMARY KEY,
    order_number         VARCHAR(20)   NOT NULL,
    user_id              BIGINT        NOT NULL REFERENCES users(id),
    address_id           BIGINT        REFERENCES addresses(id) ON DELETE SET NULL,
    shipping_name        VARCHAR(200)  NOT NULL,
    shipping_line1       VARCHAR(255)  NOT NULL,
    shipping_line2       VARCHAR(255),
    shipping_city        VARCHAR(100)  NOT NULL,
    shipping_state       VARCHAR(100)  NOT NULL,
    shipping_pin         VARCHAR(10)   NOT NULL,
    shipping_country     VARCHAR(100)  NOT NULL,
    status               VARCHAR(20)   NOT NULL DEFAULT 'CREATED'
                             CHECK (status IN ('CREATED','PAID','CONFIRMED','SHIPPED','DELIVERED','CANCELLED','RETURNED')),
    subtotal             NUMERIC(12,2) NOT NULL,
    coupon_code          VARCHAR(50),
    discount             NUMERIC(12,2) NOT NULL DEFAULT 0,
    gift_points_redeemed INT           NOT NULL DEFAULT 0,
    tax                  NUMERIC(12,2) NOT NULL,
    delivery_charge      NUMERIC(12,2) NOT NULL,
    total_amount         NUMERIC(12,2) NOT NULL,
    idempotency_key      VARCHAR(36)   NOT NULL,
    placed_at            TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    cancellable_until    TIMESTAMPTZ   NOT NULL,
    created_at           TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    updated_at           TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    CONSTRAINT orders_order_number_uk    UNIQUE (order_number),
    CONSTRAINT orders_idempotency_key_uk UNIQUE (idempotency_key)
);

CREATE INDEX orders_user_id_idx    ON orders (user_id);
CREATE INDEX orders_status_idx     ON orders (status);
CREATE INDEX orders_placed_at_idx  ON orders (placed_at DESC);

CREATE TABLE order_items (
    id                     BIGSERIAL PRIMARY KEY,
    order_id               BIGINT        NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    book_id                BIGINT        REFERENCES books(id) ON DELETE SET NULL,
    title_snapshot         VARCHAR(500)  NOT NULL,
    quantity               INT           NOT NULL CHECK (quantity > 0),
    unit_price             NUMERIC(10,2) NOT NULL,
    line_total             NUMERIC(12,2) NOT NULL,
    expected_delivery_date DATE
);

CREATE INDEX order_items_order_id_idx ON order_items (order_id);

CREATE TABLE coupons (
    id              BIGSERIAL PRIMARY KEY,
    code            VARCHAR(50)   NOT NULL,
    type            VARCHAR(10)   NOT NULL CHECK (type IN ('FLAT','PERCENT','FREESHIP')),
    value           NUMERIC(10,2) NOT NULL,
    max_discount    NUMERIC(10,2),
    min_order_value NUMERIC(10,2) NOT NULL DEFAULT 0,
    valid_from      DATE          NOT NULL,
    valid_to        DATE          NOT NULL,
    usage_limit     INT           NOT NULL,
    times_used      INT           NOT NULL DEFAULT 0 CHECK (times_used >= 0),
    is_active       BOOLEAN       NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    CONSTRAINT coupons_code_uk UNIQUE (code)
);

-- ─── Payment ─────────────────────────────────────────────────────────────────

CREATE TABLE payments (
    id                    BIGSERIAL PRIMARY KEY,
    order_id              BIGINT        NOT NULL REFERENCES orders(id),
    method                VARCHAR(20)   NOT NULL
                              CHECK (method IN ('CREDIT_CARD','DEBIT_CARD','UPI','WALLET')),
    status                VARCHAR(20)   NOT NULL DEFAULT 'INITIATED'
                              CHECK (status IN ('INITIATED','SUCCESS','FAILED','REFUNDED')),
    amount                NUMERIC(12,2) NOT NULL,
    card_last4            VARCHAR(4),
    masked_reference      VARCHAR(100),
    transaction_reference VARCHAR(100),
    gateway_response      TEXT,
    idempotency_key       VARCHAR(36)   NOT NULL,
    created_at            TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    CONSTRAINT payments_transaction_ref_uk UNIQUE (transaction_reference),
    CONSTRAINT payments_idempotency_key_uk UNIQUE (idempotency_key)
);

CREATE INDEX payments_order_id_idx ON payments (order_id);
CREATE INDEX payments_status_idx   ON payments (status);

CREATE TABLE wallet_transactions (
    id         BIGSERIAL PRIMARY KEY,
    user_id    BIGINT      NOT NULL REFERENCES users(id),
    type       VARCHAR(6)  NOT NULL CHECK (type IN ('CREDIT','DEBIT')),
    points     INT         NOT NULL CHECK (points > 0),
    reason     VARCHAR(200) NOT NULL,
    order_id   BIGINT      REFERENCES orders(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX wallet_transactions_user_id_idx  ON wallet_transactions (user_id);
CREATE INDEX wallet_transactions_order_id_idx ON wallet_transactions (order_id);

-- ─── Shipping ─────────────────────────────────────────────────────────────────

CREATE TABLE shipments (
    id                     BIGSERIAL PRIMARY KEY,
    order_id               BIGINT      NOT NULL REFERENCES orders(id),
    courier_name           VARCHAR(100),
    tracking_number        VARCHAR(100),
    status                 VARCHAR(20) NOT NULL DEFAULT 'PENDING'
                               CHECK (status IN ('PENDING','DISPATCHED','IN_TRANSIT','DELIVERED','RETURNED')),
    shipped_at             TIMESTAMPTZ,
    expected_delivery_date DATE,
    delivered_at           TIMESTAMPTZ,
    created_at             TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at             TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT shipments_order_id_uk UNIQUE (order_id)
);

CREATE TABLE shipping_rates (
    id                BIGSERIAL PRIMARY KEY,
    pin_prefix        VARCHAR(3),
    base_rate         NUMERIC(8,2)  NOT NULL,
    free_above_amount NUMERIC(10,2) NOT NULL,
    eta_days          INT           NOT NULL,
    is_default        BOOLEAN       NOT NULL DEFAULT FALSE,
    CONSTRAINT shipping_rates_pin_prefix_uk UNIQUE (pin_prefix)
);

CREATE UNIQUE INDEX shipping_rates_default_idx ON shipping_rates (is_default) WHERE is_default = TRUE;

-- ─── Review ───────────────────────────────────────────────────────────────────

CREATE TABLE reviews (
    id         BIGSERIAL PRIMARY KEY,
    book_id    BIGINT      NOT NULL REFERENCES books(id) ON DELETE CASCADE,
    user_id    BIGINT      NOT NULL REFERENCES users(id),
    rating     INT         NOT NULL CHECK (rating BETWEEN 1 AND 5),
    body       VARCHAR(100) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT reviews_user_book_uk UNIQUE (user_id, book_id)
);

CREATE INDEX reviews_book_id_idx ON reviews (book_id);
CREATE INDEX reviews_user_id_idx ON reviews (user_id);

-- ─── Wishlist ─────────────────────────────────────────────────────────────────

CREATE TABLE wishlists (
    id         BIGSERIAL PRIMARY KEY,
    user_id    BIGINT      NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT wishlists_user_id_uk UNIQUE (user_id)
);

CREATE TABLE wishlist_items (
    id          BIGSERIAL PRIMARY KEY,
    wishlist_id BIGINT      NOT NULL REFERENCES wishlists(id) ON DELETE CASCADE,
    book_id     BIGINT      NOT NULL REFERENCES books(id) ON DELETE CASCADE,
    added_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT wishlist_items_uk UNIQUE (wishlist_id, book_id)
);

-- ─── Author follows ───────────────────────────────────────────────────────────

CREATE TABLE author_follows (
    user_id     BIGINT      NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    author_id   BIGINT      NOT NULL REFERENCES authors(id) ON DELETE CASCADE,
    followed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (user_id, author_id)
);
