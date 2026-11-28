-- HGD test-only order ledger. Apply ONLY to isolated HGD_TEST_ORDERS_DB.
-- This schema contains no customer contact, shipping address or card data.
CREATE TABLE IF NOT EXISTS hgd_test_orders (
 session_id TEXT PRIMARY KEY CHECK (session_id LIKE 'cs_test_%'),
 request_id TEXT NOT NULL UNIQUE,
 lines_json TEXT NOT NULL CHECK (json_valid(lines_json)),
 subtotal_cents INTEGER NOT NULL CHECK (subtotal_cents > 0),
 total_cents INTEGER NOT NULL CHECK (total_cents >= subtotal_cents),
 currency TEXT NOT NULL CHECK (currency = 'usd'),
 created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS hgd_test_receipts (
 session_id TEXT PRIMARY KEY REFERENCES hgd_test_orders(session_id),
 event_id TEXT NOT NULL UNIQUE,
 amount_total INTEGER NOT NULL CHECK (amount_total > 0),
 currency TEXT NOT NULL CHECK (currency = 'usd'),
 received_at TEXT NOT NULL
);
CREATE VIEW IF NOT EXISTS hgd_test_order_status AS
 SELECT o.session_id,o.request_id,o.lines_json,o.subtotal_cents,
 r.amount_total AS confirmed_total_cents,o.currency,o.created_at,r.received_at,
 CASE WHEN r.session_id IS NULL THEN 'awaiting_payment_evidence' ELSE 'test_payment_verified' END AS payment_state,
 'test_only_not_fulfilled' AS fulfillment_state
 FROM hgd_test_orders o LEFT JOIN hgd_test_receipts r ON r.session_id=o.session_id;
