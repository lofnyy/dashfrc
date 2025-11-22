-- ============================================================================
-- DASHFRC - Supabase Schema Part 2: User Profiles & Statistics
-- ============================================================================
-- Kullanıcı profilleri ve istatistikler
-- ============================================================================

-- User Profiles Table
CREATE TABLE IF NOT EXISTS user_profiles (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  avatar_url TEXT,
  bio TEXT,
  location TEXT,
  website TEXT,
  github_username TEXT,
  twitter_username TEXT,
  linkedin_url TEXT,
  frc_role TEXT CHECK (frc_role IN ('student', 'mentor', 'coach', 'alumni', 'other')),
  graduation_year INTEGER,
  skills TEXT[],
  interests TEXT[],
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE user_profiles IS 'Kullanıcı profil bilgileri';

-- User Statistics Table
CREATE TABLE IF NOT EXISTS user_statistics (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  teams_joined INTEGER DEFAULT 0,
  teams_created INTEGER DEFAULT 0,
  ai_messages_sent INTEGER DEFAULT 0,
  tutorials_completed INTEGER DEFAULT 0,
  last_active_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE user_statistics IS 'Kullanıcı aktivite istatistikleri';

-- Indexes
CREATE INDEX IF NOT EXISTS idx_user_profiles_user ON user_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_user_statistics_user ON user_statistics(user_id);
