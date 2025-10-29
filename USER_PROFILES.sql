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
  frc_role TEXT, -- 'student', 'mentor', 'coach', 'alumni', 'other'
  graduation_year INTEGER,
  skills TEXT[], -- Array of skills
  interests TEXT[], -- Array of interests
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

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

-- Enable RLS
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_statistics ENABLE ROW LEVEL SECURITY;

-- Policies for user_profiles
CREATE POLICY "Anyone can view profiles" ON user_profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON user_profiles FOR UPDATE USING (auth.uid()::bigint = user_id);
CREATE POLICY "Users can insert own profile" ON user_profiles FOR INSERT WITH CHECK (auth.uid()::bigint = user_id);

-- Policies for user_statistics
CREATE POLICY "Anyone can view statistics" ON user_statistics FOR SELECT USING (true);
CREATE POLICY "Users can update own statistics" ON user_statistics FOR UPDATE USING (auth.uid()::bigint = user_id);
CREATE POLICY "Users can insert own statistics" ON user_statistics FOR INSERT WITH CHECK (auth.uid()::bigint = user_id);

-- Indexes
CREATE INDEX idx_user_profiles_user ON user_profiles(user_id);
CREATE INDEX idx_user_statistics_user ON user_statistics(user_id);

-- Function to create profile and statistics on user creation
CREATE OR REPLACE FUNCTION create_user_profile_and_stats()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO user_profiles (user_id) VALUES (NEW.id);
  INSERT INTO user_statistics (user_id) VALUES (NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-create profile and statistics
CREATE TRIGGER on_user_created
  AFTER INSERT ON users
  FOR EACH ROW
  EXECUTE FUNCTION create_user_profile_and_stats();
