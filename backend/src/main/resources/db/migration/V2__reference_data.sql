-- Reference data: categories, publishers, shipping rates, coupons

-- ─── Category tree ────────────────────────────────────────────────────────────
INSERT INTO categories (name, slug, parent_id, sort_order) VALUES
    ('Fiction',     'fiction',     NULL, 0),
    ('Non-Fiction',  'non-fiction', NULL, 1);

INSERT INTO categories (name, slug, parent_id, sort_order)
SELECT name, slug, p.id, sort_order
FROM (VALUES
    ('Romance',                'romance',                 'fiction',      1),
    ('Mystery',                'mystery',                 'fiction',      2),
    ('Science Fiction',        'science-fiction',         'fiction',      3),
    ('Fantasy',                'fantasy',                 'fiction',      4),
    ('Historical',             'historical',              'fiction',      5),
    ('Children''s',            'childrens',               'fiction',     11),
    ('Young Adult',            'young-adult',             'fiction',     12),
    ('Comics & Graphic Novels','comics-graphic-novels',   'fiction',     13),
    ('Poetry',                 'poetry',                  'fiction',     14),
    ('Drama',                  'drama',                   'fiction',     15),
    ('Biography',              'biography',               'non-fiction',  6),
    ('Self Help',              'self-help',               'non-fiction',  7),
    ('Memoir',                 'memoir',                  'non-fiction',  8),
    ('Travel',                 'travel',                  'non-fiction',  9),
    ('Cooking',                'cooking',                 'non-fiction', 10),
    ('Science',                'science',                 'non-fiction', 16),
    ('Philosophy',             'philosophy',              'non-fiction', 17),
    ('Religion',               'religion',                'non-fiction', 18),
    ('Language Learning',      'language-learning',       'non-fiction', 19),
    ('Thriller',               'thriller',                'fiction',     20),
    ('Horror',                 'horror',                  'fiction',     21),
    ('Love',                   'love',                    'fiction',     22)
) AS v(name, slug, parent_slug, sort_order)
JOIN categories p ON p.slug = v.parent_slug;

-- ─── Publishers ───────────────────────────────────────────────────────────────
INSERT INTO publishers (name) VALUES
    ('ABC Publishers'),
    ('Penguin Random House India'),
    ('HarperCollins India'),
    ('Rupa Publications'),
    ('Westland Books'),
    ('Juggernaut Books'),
    ('Bloomsbury India'),
    ('Fingerprint Publishing');

-- ─── Shipping rates ───────────────────────────────────────────────────────────
INSERT INTO shipping_rates (pin_prefix, base_rate, free_above_amount, eta_days, is_default) VALUES
    ('600', 40.00, 500.00, 3, FALSE),   -- Chennai
    ('110', 40.00, 500.00, 2, FALSE),   -- Delhi
    ('400', 40.00, 500.00, 2, FALSE),   -- Mumbai
    ('560', 40.00, 500.00, 2, FALSE),   -- Bengaluru
    ('500', 40.00, 500.00, 3, FALSE),   -- Hyderabad
    ('700', 40.00, 500.00, 4, FALSE),   -- Kolkata
    ('380', 50.00, 600.00, 5, FALSE),   -- Ahmedabad
    ('411', 40.00, 500.00, 3, FALSE),   -- Pune
    (NULL,  60.00, 700.00, 7, TRUE);    -- default fallback

-- ─── Coupons ──────────────────────────────────────────────────────────────────
INSERT INTO coupons (code, type, value, max_discount, min_order_value, valid_from, valid_to, usage_limit, is_active) VALUES
    ('WELCOME100', 'FLAT',    100.00, NULL,   400.00, '2025-01-01', '2027-12-31', 1000, TRUE),
    ('READMORE10', 'PERCENT',  10.00, 150.00,   0.00, '2025-01-01', '2027-12-31',  500, TRUE),
    ('FREESHIP',   'FREESHIP',  0.00, NULL,      0.00, '2025-01-01', '2027-12-31', 2000, TRUE);
