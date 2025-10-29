-- Team Landing Pages Table
CREATE TABLE IF NOT EXISTS team_landing_pages (
  id BIGSERIAL PRIMARY KEY,
  team_id BIGINT NOT NULL UNIQUE REFERENCES teams(id) ON DELETE CASCADE,
  html_content TEXT DEFAULT '',
  css_content TEXT DEFAULT '',
  js_content TEXT DEFAULT '',
  is_active BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE team_landing_pages ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Anyone can view landing pages" ON team_landing_pages;
DROP POLICY IF EXISTS "Anyone can manage landing pages" ON team_landing_pages;

-- Policies
-- Anyone can view active landing pages
CREATE POLICY "Anyone can view landing pages" ON team_landing_pages
  FOR SELECT
  USING (is_active = true);

-- Team owners can manage their landing pages
CREATE POLICY "Anyone can manage landing pages" ON team_landing_pages
  FOR ALL
  USING (true);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_team_landing_pages_team ON team_landing_pages(team_id);
CREATE INDEX IF NOT EXISTS idx_team_landing_pages_active ON team_landing_pages(is_active);

-- Trigger for updated_at
CREATE OR REPLACE FUNCTION update_team_landing_pages_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS team_landing_pages_updated_at ON team_landing_pages;
CREATE TRIGGER team_landing_pages_updated_at
  BEFORE UPDATE ON team_landing_pages
  FOR EACH ROW
  EXECUTE FUNCTION update_team_landing_pages_updated_at();

-- Default template
INSERT INTO team_landing_pages (team_id, html_content, css_content, js_content, is_active)
SELECT id, 
  '<div class="welcome-container">
    <h1>Takımımıza Hoş Geldiniz! 🎉</h1>
    <p>Biz harika bir FRC takımıyız.</p>
    <button class="join-btn">Katıl</button>
  </div>',
  '.welcome-container {
    text-align: center;
    padding: 40px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-radius: 20px;
  }
  h1 { font-size: 2.5rem; margin-bottom: 20px; }
  p { font-size: 1.2rem; margin-bottom: 30px; }
  .join-btn {
    padding: 15px 40px;
    font-size: 1.1rem;
    background: white;
    color: #667eea;
    border: none;
    border-radius: 50px;
    cursor: pointer;
    font-weight: bold;
    transition: transform 0.2s;
  }
  .join-btn:hover { transform: scale(1.05); }',
  'console.log("Takım sayfası yüklendi!");',
  false
FROM teams
WHERE NOT EXISTS (
  SELECT 1 FROM team_landing_pages WHERE team_landing_pages.team_id = teams.id
);
