CREATE TABLE IF NOT EXISTS supplier_sync_batches (
 slot TEXT PRIMARY KEY,
 day TEXT NOT NULL,
 query_index INTEGER NOT NULL CHECK(query_index BETWEEN 0 AND 11),
 page INTEGER NOT NULL CHECK(page BETWEEN 1 AND 3),
 started_at TEXT NOT NULL,
 finished_at TEXT,
 status TEXT NOT NULL CHECK(status IN ('running','complete','failed')),
 candidate_count INTEGER NOT NULL DEFAULT 0,
 reserved_points INTEGER NOT NULL DEFAULT 50 CHECK(reserved_points=50),
 stop_reason TEXT,
 result_json TEXT,
 UNIQUE(day,query_index)
);
CREATE INDEX IF NOT EXISTS supplier_sync_batches_day ON supplier_sync_batches(day,status);
CREATE VIEW IF NOT EXISTS supplier_candidates_latest AS
 SELECT product_id,observed_at,record_json FROM (
 SELECT json_extract(j.value,'$.productId') AS product_id,
        json_extract(j.value,'$.observedAt') AS observed_at,
        j.value AS record_json,
        row_number() OVER(PARTITION BY json_extract(j.value,'$.productId') ORDER BY b.slot DESC) AS rn
 FROM supplier_sync_batches b, json_each(b.result_json,'$.products') j
 WHERE b.status='complete' AND b.result_json IS NOT NULL
 ) WHERE rn=1;
