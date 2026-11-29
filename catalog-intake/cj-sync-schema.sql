CREATE TABLE IF NOT EXISTS supplier_sync_runs (
  day TEXT PRIMARY KEY,
  started_at TEXT NOT NULL,
  finished_at TEXT,
  status TEXT NOT NULL CHECK(status IN ('running','complete','partial','failed')),
  candidate_count INTEGER NOT NULL DEFAULT 0,
  estimated_points INTEGER NOT NULL DEFAULT 0,
  stop_reason TEXT,
  result_json TEXT
);
CREATE INDEX IF NOT EXISTS supplier_sync_runs_status ON supplier_sync_runs(status,day);
