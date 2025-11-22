-- ============================================================================
-- DASHFRC - Supabase Schema Part 5: Tutorials System
-- ============================================================================
-- Eğitim sistemi
-- ============================================================================

-- Tutorial Categories Table
CREATE TABLE IF NOT EXISTS tutorial_categories (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE tutorial_categories IS 'Eğitim kategorileri';

-- Tutorials Table
CREATE TABLE IF NOT EXISTS tutorials (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('general', 'team')),
  team_id BIGINT REFERENCES teams(id) ON DELETE CASCADE,
  created_by BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  approved_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
  approved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE tutorials IS 'Eğitim içerikleri';

-- Tutorial Category Relations
CREATE TABLE IF NOT EXISTS tutorial_category_relations (
  tutorial_id BIGINT NOT NULL REFERENCES tutorials(id) ON DELETE CASCADE,
  category_id BIGINT NOT NULL REFERENCES tutorial_categories(id) ON DELETE CASCADE,
  PRIMARY KEY (tutorial_id, category_id)
);

-- Tutorial Likes
CREATE TABLE IF NOT EXISTS tutorial_likes (
  tutorial_id BIGINT NOT NULL REFERENCES tutorials(id) ON DELETE CASCADE,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (tutorial_id, user_id)
);

-- Tutorial Comments
CREATE TABLE IF NOT EXISTS tutorial_comments (
  id BIGSERIAL PRIMARY KEY,
  tutorial_id BIGINT NOT NULL REFERENCES tutorials(id) ON DELETE CASCADE,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tutorial Images
CREATE TABLE IF NOT EXISTS tutorial_images (
  id BIGSERIAL PRIMARY KEY,
  tutorial_id BIGINT NOT NULL REFERENCES tutorials(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT,
  position INTEGER NOT NULL DEFAULT 0,
  uploaded_by BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Admin Users
CREATE TABLE IF NOT EXISTS admin_users (
  user_id BIGINT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  granted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  granted_by BIGINT REFERENCES users(id) ON DELETE SET NULL
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_tutorials_type ON tutorials(type);
CREATE INDEX IF NOT EXISTS idx_tutorials_status ON tutorials(status);
CREATE INDEX IF NOT EXISTS idx_tutorials_team ON tutorials(team_id);
CREATE INDEX IF NOT EXISTS idx_tutorial_comments_tutorial ON tutorial_comments(tutorial_id);
CREATE INDEX IF NOT EXISTS idx_tutorial_images_tutorial ON tutorial_images(tutorial_id);

-- Default categories
INSERT INTO tutorial_categories (name, description, icon) VALUES
  ('Programlama', 'Robot programlama ve kod yazma', 'Code'),
  ('Mekanik', 'Robot tasarım ve mekanik sistemler', 'Wrench'),
  ('Elektrik', 'Elektronik ve kablolama', 'Zap'),
  ('Strategi', 'Oyun stratejileri ve taktikler', 'Target'),
  ('Takım Yönetimi', 'Takım organizasyonu ve iletişim', 'Users'),
  ('Başlangıç', 'Yeni başlayanlar için temel bilgiler', 'BookOpen')
ON CONFLICT DO NOTHING;
