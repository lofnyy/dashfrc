-- ============================================================================
-- DASHFRC - Supabase Schema Part 6: Functions & Triggers
-- ============================================================================
-- Fonksiyonlar ve tetikleyiciler
-- ============================================================================

-- Function: Update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function: Create user profile and statistics on user creation
CREATE OR REPLACE FUNCTION create_user_profile_and_stats()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO user_profiles (user_id) VALUES (NEW.id);
  INSERT INTO user_statistics (user_id) VALUES (NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function: Create default task columns for new teams
CREATE OR REPLACE FUNCTION create_default_task_columns()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO task_columns (team_id, title, color, position) VALUES
    (NEW.id, 'Yapılacak', '#8B5CF6', 0),
    (NEW.id, 'Devam Ediyor', '#3B82F6', 1),
    (NEW.id, 'Tamamlandı', '#10B981', 2);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function: Create default landing page for new teams
CREATE OR REPLACE FUNCTION create_default_landing_page()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO team_landing_pages (team_id, html_content, css_content, js_content, is_active)
  VALUES (
    NEW.id,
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
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers: Auto-update updated_at columns
DROP TRIGGER IF EXISTS user_profiles_updated_at ON user_profiles;
CREATE TRIGGER user_profiles_updated_at
  BEFORE UPDATE ON user_profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS user_statistics_updated_at ON user_statistics;
CREATE TRIGGER user_statistics_updated_at
  BEFORE UPDATE ON user_statistics
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS join_requests_updated_at ON join_requests;
CREATE TRIGGER join_requests_updated_at
  BEFORE UPDATE ON join_requests
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS team_landing_pages_updated_at ON team_landing_pages;
CREATE TRIGGER team_landing_pages_updated_at
  BEFORE UPDATE ON team_landing_pages
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS task_columns_updated_at ON task_columns;
CREATE TRIGGER task_columns_updated_at
  BEFORE UPDATE ON task_columns
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS task_cards_updated_at ON task_cards;
CREATE TRIGGER task_cards_updated_at
  BEFORE UPDATE ON task_cards
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS tutorials_updated_at ON tutorials;
CREATE TRIGGER tutorials_updated_at
  BEFORE UPDATE ON tutorials
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Trigger: Auto-create profile and statistics on user creation
DROP TRIGGER IF EXISTS on_user_created ON users;
CREATE TRIGGER on_user_created
  AFTER INSERT ON users
  FOR EACH ROW
  EXECUTE FUNCTION create_user_profile_and_stats();

-- Trigger: Auto-create task columns on team creation
DROP TRIGGER IF EXISTS on_team_created_columns ON teams;
CREATE TRIGGER on_team_created_columns
  AFTER INSERT ON teams
  FOR EACH ROW
  EXECUTE FUNCTION create_default_task_columns();

-- Trigger: Auto-create landing page on team creation
DROP TRIGGER IF EXISTS on_team_created_landing ON teams;
CREATE TRIGGER on_team_created_landing
  AFTER INSERT ON teams
  FOR EACH ROW
  EXECUTE FUNCTION create_default_landing_page();
