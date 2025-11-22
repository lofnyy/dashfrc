-- ============================================================================
-- DASHFRC - Supabase Schema Part 4: Task Management (Kanban)
-- ============================================================================
-- Görev yönetimi sistemi
-- ============================================================================

-- Legacy Tasks Table (geriye dönük uyumluluk)
CREATE TABLE IF NOT EXISTS tasks (
  id BIGSERIAL PRIMARY KEY,
  team_id BIGINT NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  date DATE NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  created_by BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE tasks IS 'Eski görev sistemi (legacy)';

-- Task Columns Table (Kanban Kolonları)
CREATE TABLE IF NOT EXISTS task_columns (
  id BIGSERIAL PRIMARY KEY,
  team_id BIGINT NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  color TEXT DEFAULT '#3B82F6',
  position INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE task_columns IS 'Kanban board kolonları';

-- Task Cards Table (Görev Kartları)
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

COMMENT ON TABLE task_cards IS 'Kanban kartları (görevler)';

-- Task Labels Table
CREATE TABLE IF NOT EXISTS task_labels (
  id BIGSERIAL PRIMARY KEY,
  team_id BIGINT NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  color TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE task_labels IS 'Görev etiketleri';

-- Task Card Labels Table (many-to-many)
CREATE TABLE IF NOT EXISTS task_card_labels (
  card_id BIGINT NOT NULL REFERENCES task_cards(id) ON DELETE CASCADE,
  label_id BIGINT NOT NULL REFERENCES task_labels(id) ON DELETE CASCADE,
  PRIMARY KEY (card_id, label_id)
);

COMMENT ON TABLE task_card_labels IS 'Kartlar ve etiketler arasındaki ilişki';

-- Indexes
CREATE INDEX IF NOT EXISTS idx_tasks_team ON tasks(team_id);
CREATE INDEX IF NOT EXISTS idx_task_columns_team ON task_columns(team_id);
CREATE INDEX IF NOT EXISTS idx_task_columns_position ON task_columns(team_id, position);
CREATE INDEX IF NOT EXISTS idx_task_cards_column ON task_cards(column_id);
CREATE INDEX IF NOT EXISTS idx_task_cards_team ON task_cards(team_id);
CREATE INDEX IF NOT EXISTS idx_task_cards_position ON task_cards(column_id, position);
CREATE INDEX IF NOT EXISTS idx_task_labels_team ON task_labels(team_id);
