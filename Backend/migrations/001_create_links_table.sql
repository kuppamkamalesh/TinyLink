CREATE TABLE IF NOT EXISTS links (
  code VARCHAR(8) PRIMARY KEY,
  target_url TEXT NOT NULL,
  clicks INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_clicked TIMESTAMP WITH TIME ZONE
);

CREATE INDEX IF NOT EXISTS idx_links_target_url ON links (target_url);
