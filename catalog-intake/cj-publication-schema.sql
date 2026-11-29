CREATE TABLE IF NOT EXISTS reviewed_supplier_products (
 product_id TEXT PRIMARY KEY,
 record_json TEXT NOT NULL CHECK(json_valid(record_json)),
 updated_at TEXT NOT NULL
);
