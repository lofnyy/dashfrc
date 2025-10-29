-- Task Management System Tables

-- Task Columns (Kanban columns)
CREATE TABLE IF NOT EXISTS task_columns (
  id BIGSERIAL PRIMARY KEY,
  team_id BIGINT NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  color TEXT DEFAULT '#3B82F6',
  position INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Task Cards
CREATE TABLE IF NOT EXISTS task_cards (
  id BIGSERIAL PRIMARY KEY,
  column_id BIGINT NOT NULL REFERENCES task_columns(id) ON DELETE CASCADE,
  team_id BIGINT NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  assigned_to BIGINT REFERENCES users(id) ON DELETE SET NULL,
  position INTEGER NOT NULL DEFAULT 0,
  created_by BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Task Labels
CREATE TABLE IF NOT EXISTS task_labels (
  id BIGSERIAL PRIMARY KEY,
  team_id BIGINT NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  color TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Task Card Labels (many-to-many)
CREATE TABLE IF NOT EXISTS task_card_labels (
  card_id BIGINT NOT NULL REFERENCES task_cards(id) ON DELETE CASCADE,
  label_id BIGINT NOT NULL REFERENCES task_labels(id) ON DELETE CASCADE,
  PRIMARY KEY (card_id, label_id)
);

-- Enable RLS
ALTER TABLE task_columns ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_labels ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_card_labels ENABLE ROW LEVEL SECURITY;

-- Policies (anyone can view and manage for now)
CREATE POLICY "Anyone can manage task columns" ON task_columns FOR ALL USING (true);
CREATE POLICY "Anyone can manage task cards" ON task_cards FOR ALL USING (true);
CREATE POLICY "Anyone can manage task labels" ON task_labels FOR ALL USING (true);
CREATE POLICY "Anyone can manage task card labels" ON task_card_labels FOR ALL USING (true);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_task_columns_team ON task_columns(team_id);
CREATE INDEX IF NOT EXISTS idx_task_columns_position ON task_columns(position);
CREATE INDEX IF NOT EXISTS idx_task_cards_column ON task_cards(column_id);
CREATE INDEX IF NOT EXISTS idx_task_cards_team ON task_cards(team_id);
CREATE INDEX IF NOT EXISTS idx_task_cards_position ON task_cards(position);
CREATE INDEX IF NOT EXISTS idx_task_labels_team ON task_labels(team_id);

-- Triggers for updated_at
CREATE OR REPLACE FUNCTION update_task_columns_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION update_task_cards_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS task_columns_updated_at ON task_columns;
CREATE TRIGGER task_columns_updated_at
  BEFORE UPDATE ON task_columns
  FOR EACH ROW
  EXECUTE FUNCTION update_task_columns_updated_at();

DROP TRIGGER IF EXISTS task_cards_updated_at ON task_cards;
CREATE TRIGGER task_cards_updated_at
  BEFORE UPDATE ON task_cards
  FOR EACH ROW
  EXECUTE FUNCTION update_task_cards_updated_at();

-- Default columns for existing teams
INSERT INTO task_columns (team_id, title, color, position)
SELECT id, 'Yapılacak', '#8B5CF6', 0 FROM teams
WHERE NOT EXISTS (SELECT 1 FROM task_columns WHERE task_columns.team_id = teams.id);

INSERT INTO task_columns (team_id, title, color, position)
SELECT id, 'Devam Ediyor', '#3B82F6', 1 FROM teams
WHERE NOT EXISTS (SELECT 1 FROM task_columns WHERE task_columns.team_id = teams.id AND title = 'Devam Ediyor');

INSERT INTO task_columns (team_id, title, color, position)
SELECT id, 'Tamamlandı', '#10B981', 2 FROM teams
WHERE NOT EXISTS (SELECT 1 FROM task_columns WHERE task_columns.team_id = teams.id AND title = 'Tamamlandı');
