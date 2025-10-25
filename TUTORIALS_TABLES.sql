-- Tutorials table (Genel ve Takım İçi Eğitimler)
CREATE TABLE IF NOT EXISTS tutorials (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('general', 'team')), -- general veya team
  team_id BIGINT REFERENCES teams(id) ON DELETE CASCADE, -- team için, general için NULL
  created_by BIGINT NOT NULL REFERENCES users(id),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  approved_by BIGINT REFERENCES users(id), -- Admin veya takım kurucusu
  approved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tutorial categories (Kategori sistemi)
CREATE TABLE IF NOT EXISTS tutorial_categories (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT, -- Lucide icon adı
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tutorial-Category ilişkisi
CREATE TABLE IF NOT EXISTS tutorial_category_relations (
  tutorial_id BIGINT NOT NULL REFERENCES tutorials(id) ON DELETE CASCADE,
  category_id BIGINT NOT NULL REFERENCES tutorial_categories(id) ON DELETE CASCADE,
  PRIMARY KEY (tutorial_id, category_id)
);

-- Tutorial likes/reactions
CREATE TABLE IF NOT EXISTS tutorial_likes (
  tutorial_id BIGINT NOT NULL REFERENCES tutorials(id) ON DELETE CASCADE,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  PRIMARY KEY (tutorial_id, user_id)
);

-- Tutorial comments
CREATE TABLE IF NOT EXISTS tutorial_comments (
  id BIGSERIAL PRIMARY KEY,
  tutorial_id BIGINT NOT NULL REFERENCES tutorials(id) ON DELETE CASCADE,
  user_id BIGINT NOT NULL REFERENCES users(id),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Admin users table (Admin yetkileri)
CREATE TABLE IF NOT EXISTS admin_users (
  user_id BIGINT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  granted_at TIMESTAMPTZ DEFAULT NOW(),
  granted_by BIGINT REFERENCES users(id)
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_tutorials_type ON tutorials(type);
CREATE INDEX IF NOT EXISTS idx_tutorials_status ON tutorials(status);
CREATE INDEX IF NOT EXISTS idx_tutorials_team ON tutorials(team_id);
CREATE INDEX IF NOT EXISTS idx_tutorials_created_by ON tutorials(created_by);
CREATE INDEX IF NOT EXISTS idx_tutorial_comments_tutorial ON tutorial_comments(tutorial_id);

-- Varsayılan kategoriler ekle
INSERT INTO tutorial_categories (name, description, icon) VALUES
  ('Programlama', 'Robot programlama ve kod yazma', 'Code'),
  ('Mekanik', 'Robot tasarım ve mekanik sistemler', 'Wrench'),
  ('Elektrik', 'Elektronik ve kablolama', 'Zap'),
  ('Strategi', 'Oyun stratejileri ve taktikler', 'Target'),
  ('Takım Yönetimi', 'Takım organizasyonu ve iletişim', 'Users'),
  ('Başlangıç', 'Yeni başlayanlar için temel bilgiler', 'BookOpen')
ON CONFLICT DO NOTHING;
