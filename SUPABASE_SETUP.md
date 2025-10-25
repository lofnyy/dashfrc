# 🔐 Supabase Kurulum Rehberi

## Adım 1: Supabase Hesabı Oluştur

1. https://supabase.com adresine git
2. "Start your project" butonuna tıkla
3. GitHub hesabınla giriş yap
4. "New Project" butonuna tıkla
5. Şu bilgileri gir:
   - **Name:** dashfrc
   - **Database Password:** Güçlü bir şifre oluştur (KAYDET!)
   - **Region:** Europe (Frankfurt) - Türkiye'ye en yakın
6. "Create new project" butonuna tıkla (2-3 dakika sürer)

## Adım 2: Database Tablolarını Oluştur

1. Sol menüden **"SQL Editor"** sekmesine git
2. Aşağıdaki SQL kodunu yapıştır ve **"Run"** butonuna bas:

```sql
-- Users table
CREATE TABLE users (
  id BIGSERIAL PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Teams table
CREATE TABLE teams (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  number INTEGER UNIQUE NOT NULL,
  description TEXT,
  created_by BIGINT NOT NULL REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Team members table
CREATE TABLE team_members (
  team_id BIGINT NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (team_id, user_id)
);

-- Tasks table
CREATE TABLE tasks (
  id BIGSERIAL PRIMARY KEY,
  team_id BIGINT NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  date DATE NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  created_by BIGINT NOT NULL REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Posts table
CREATE TABLE posts (
  id BIGSERIAL PRIMARY KEY,
  team_id BIGINT NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_by BIGINT NOT NULL REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Post likes table
CREATE TABLE post_likes (
  post_id BIGINT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, user_id)
);

-- Indexes for better performance
CREATE INDEX idx_team_members_team ON team_members(team_id);
CREATE INDEX idx_team_members_user ON team_members(user_id);
CREATE INDEX idx_tasks_team ON tasks(team_id);
CREATE INDEX idx_posts_team ON posts(team_id);
```

## Adım 3: API Keys'i Al

1. Sol menüden **"Settings"** > **"API"** sekmesine git
2. Şu bilgileri kopyala ve KAYDET:
   - **Project URL:** `https://xxxxx.supabase.co`
   - **anon public key:** `eyJhbGc...` (uzun bir key)

## Adım 4: Row Level Security'yi Kapat (Basit Kullanım İçin)

1. Sol menüden **"Authentication"** > **"Policies"** sekmesine git
2. Her tablo için "Disable RLS" butonuna bas
   (Veya özel güvenlik kuralları ekleyebilirsin)

## ✅ Hazır!

Artık Supabase URL ve API Key'iniz var. Netlify'de environment variable olarak ekleyeceğiz.
