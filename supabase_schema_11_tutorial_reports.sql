-- DASHFRC - Tutorial Reporting System
-- Eğitimleri raporlamak için gereken tablo ve politikalar

CREATE TABLE IF NOT EXISTS tutorial_reports (
  id BIGSERIAL PRIMARY KEY,
  tutorial_id BIGINT NOT NULL REFERENCES tutorials(id) ON DELETE CASCADE,
  reporter_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reason TEXT NOT NULL,
  details TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'dismissed')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS
ALTER TABLE tutorial_reports ENABLE ROW LEVEL SECURITY;

-- Politikalar
CREATE POLICY "Everyone can report tutorials" ON tutorial_reports FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins can view and manage reports" ON tutorial_reports FOR ALL USING (true) WITH CHECK (true);

COMMENT ON TABLE tutorial_reports IS 'Eğitim raporları';
