CREATE TABLE IF NOT EXISTS supplier_variant_checks (
 slot TEXT PRIMARY KEY, day TEXT NOT NULL, product_id TEXT NOT NULL UNIQUE,
 status TEXT NOT NULL CHECK(status IN ('running','excluded','supplier_error','no_exact_variant_photo','no_eligible_freight_or_stock','quoted')),
 started_at TEXT NOT NULL, finished_at TEXT, reserved_points INTEGER NOT NULL CHECK(reserved_points=30), result_json TEXT
);
CREATE INDEX IF NOT EXISTS supplier_variant_checks_day ON supplier_variant_checks(day,status);
