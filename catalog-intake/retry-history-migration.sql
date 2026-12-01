-- Retain all attempt history; only throttled attempts may be repeated.
DROP VIEW supplier_candidates_latest;
ALTER TABLE supplier_sync_batches RENAME TO supplier_sync_batches_pre_retry;
CREATE TABLE supplier_sync_batches (
 slot TEXT PRIMARY KEY, day TEXT NOT NULL, query_index INTEGER NOT NULL CHECK(query_index BETWEEN 0 AND 11), page INTEGER NOT NULL CHECK(page BETWEEN 1 AND 3), started_at TEXT NOT NULL, finished_at TEXT, status TEXT NOT NULL CHECK(status IN ('running','complete','failed')), candidate_count INTEGER NOT NULL DEFAULT 0, reserved_points INTEGER NOT NULL DEFAULT 50 CHECK(reserved_points=50), stop_reason TEXT, result_json TEXT
);
INSERT INTO supplier_sync_batches SELECT * FROM supplier_sync_batches_pre_retry;
CREATE INDEX supplier_sync_batches_retry_day ON supplier_sync_batches(day,status);
CREATE UNIQUE INDEX supplier_sync_batches_nonretry ON supplier_sync_batches(day,query_index) WHERE status!='failed' OR COALESCE(json_extract(result_json,'$.requests[0].code'),0)!=1600200;
CREATE VIEW supplier_candidates_latest AS SELECT product_id,observed_at,record_json FROM (SELECT json_extract(j.value,'$.productId') AS product_id,json_extract(j.value,'$.observedAt') AS observed_at,j.value AS record_json,row_number() OVER(PARTITION BY json_extract(j.value,'$.productId') ORDER BY b.slot DESC) AS rn FROM supplier_sync_batches b,json_each(b.result_json,'$.products') j WHERE b.status='complete' AND b.result_json IS NOT NULL) WHERE rn=1;
ALTER TABLE supplier_variant_checks RENAME TO supplier_variant_checks_pre_retry;
CREATE TABLE supplier_variant_checks (
 slot TEXT PRIMARY KEY, day TEXT NOT NULL, product_id TEXT NOT NULL, status TEXT NOT NULL CHECK(status IN ('running','excluded','supplier_error','no_exact_variant_photo','no_eligible_freight_or_stock','quoted')), started_at TEXT NOT NULL, finished_at TEXT, reserved_points INTEGER NOT NULL CHECK(reserved_points=30), result_json TEXT
);
INSERT INTO supplier_variant_checks SELECT * FROM supplier_variant_checks_pre_retry;
CREATE INDEX supplier_variant_checks_retry_day ON supplier_variant_checks(day,status);
CREATE INDEX supplier_variant_checks_product ON supplier_variant_checks(product_id,day);
CREATE UNIQUE INDEX supplier_variant_checks_nonretry ON supplier_variant_checks(product_id) WHERE status!='supplier_error' OR COALESCE(json_extract(result_json,'$.code'),0)!=1600200;
