-- ============================================================================
-- DASHFRC - Supabase Schema Part 7: Row Level Security (RLS)
-- ============================================================================
-- Güvenlik politikaları
-- ============================================================================

-- Drop all existing policies first
DROP POLICY IF EXISTS "Public read access" ON users;
DROP POLICY IF EXISTS "Public teams visible" ON teams;
DROP POLICY IF EXISTS "Anyone can create teams" ON teams;
DROP POLICY IF EXISTS "Anyone can update teams" ON teams;
DROP POLICY IF EXISTS "Public read access" ON team_members;
DROP POLICY IF EXISTS "Anyone can join teams" ON team_members;
DROP POLICY IF EXISTS "Anyone can leave teams" ON team_members;
DROP POLICY IF EXISTS "Anyone can view profiles" ON user_profiles;
DROP POLICY IF EXISTS "Anyone can update profiles" ON user_profiles;
DROP POLICY IF EXISTS "Anyone can insert profiles" ON user_profiles;
DROP POLICY IF EXISTS "Anyone can view statistics" ON user_statistics;
DROP POLICY IF EXISTS "Anyone can update statistics" ON user_statistics;
DROP POLICY IF EXISTS "Anyone can insert statistics" ON user_statistics;
DROP POLICY IF EXISTS "Anyone can view join requests" ON join_requests;
DROP POLICY IF EXISTS "Anyone can create requests" ON join_requests;
DROP POLICY IF EXISTS "Anyone can delete requests" ON join_requests;
DROP POLICY IF EXISTS "Anyone can update requests" ON join_requests;
DROP POLICY IF EXISTS "Anyone can view posts" ON posts;
DROP POLICY IF EXISTS "Anyone can create posts" ON posts;
DROP POLICY IF EXISTS "Anyone can delete posts" ON posts;
DROP POLICY IF EXISTS "Anyone can view likes" ON post_likes;
DROP POLICY IF EXISTS "Anyone can like posts" ON post_likes;
DROP POLICY IF EXISTS "Anyone can unlike posts" ON post_likes;
DROP POLICY IF EXISTS "Active pages visible" ON team_landing_pages;
DROP POLICY IF EXISTS "Anyone can manage pages" ON team_landing_pages;
DROP POLICY IF EXISTS "Anyone can manage tasks" ON tasks;
DROP POLICY IF EXISTS "Anyone can manage columns" ON task_columns;
DROP POLICY IF EXISTS "Anyone can manage cards" ON task_cards;
DROP POLICY IF EXISTS "Anyone can manage labels" ON task_labels;
DROP POLICY IF EXISTS "Anyone can manage card labels" ON task_card_labels;
DROP POLICY IF EXISTS "Anyone can view categories" ON tutorial_categories;
DROP POLICY IF EXISTS "Approved tutorials visible" ON tutorials;
DROP POLICY IF EXISTS "Anyone can create tutorials" ON tutorials;
DROP POLICY IF EXISTS "Anyone can update tutorials" ON tutorials;
DROP POLICY IF EXISTS "Anyone can view relations" ON tutorial_category_relations;
DROP POLICY IF EXISTS "Anyone can manage relations" ON tutorial_category_relations;
DROP POLICY IF EXISTS "Anyone can view tutorial likes" ON tutorial_likes;
DROP POLICY IF EXISTS "Anyone can like tutorials" ON tutorial_likes;
DROP POLICY IF EXISTS "Anyone can unlike tutorials" ON tutorial_likes;
DROP POLICY IF EXISTS "Anyone can view comments" ON tutorial_comments;
DROP POLICY IF EXISTS "Anyone can create comments" ON tutorial_comments;
DROP POLICY IF EXISTS "Anyone can delete comments" ON tutorial_comments;
DROP POLICY IF EXISTS "Anyone can view images" ON tutorial_images;
DROP POLICY IF EXISTS "Anyone can manage images" ON tutorial_images;
DROP POLICY IF EXISTS "Anyone can view admins" ON admin_users;

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_statistics ENABLE ROW LEVEL SECURITY;
ALTER TABLE join_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_landing_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_columns ENABLE ROW LEVEL SECURITY; 
ALTER TABLE task_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_labels ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_card_labels ENABLE ROW LEVEL SECURITY;
ALTER TABLE tutorial_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE tutorials ENABLE ROW LEVEL SECURITY;
ALTER TABLE tutorial_category_relations ENABLE ROW LEVEL SECURITY;
ALTER TABLE tutorial_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE tutorial_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE tutorial_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Public read access" ON users FOR SELECT USING (true);
CREATE POLICY "Anyone can register" ON users FOR INSERT WITH CHECK (true);

-- Teams policies
CREATE POLICY "Public teams visible" ON teams FOR SELECT USING (is_public = true);
CREATE POLICY "Anyone can create teams" ON teams FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update teams" ON teams FOR UPDATE USING (true);

-- Team members policies
CREATE POLICY "Public read access" ON team_members FOR SELECT USING (true);
CREATE POLICY "Anyone can join teams" ON team_members FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can leave teams" ON team_members FOR DELETE USING (true);

-- User profiles policies
CREATE POLICY "Anyone can view profiles" ON user_profiles FOR SELECT USING (true);
CREATE POLICY "Anyone can update profiles" ON user_profiles FOR UPDATE USING (true);
CREATE POLICY "Anyone can insert profiles" ON user_profiles FOR INSERT WITH CHECK (true);

-- User statistics policies
CREATE POLICY "Anyone can view statistics" ON user_statistics FOR SELECT USING (true);
CREATE POLICY "Anyone can update statistics" ON user_statistics FOR UPDATE USING (true);
CREATE POLICY "Anyone can insert statistics" ON user_statistics FOR INSERT WITH CHECK (true);

-- Join requests policies
CREATE POLICY "Anyone can view join requests" ON join_requests FOR SELECT USING (true);
CREATE POLICY "Anyone can create requests" ON join_requests FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can delete requests" ON join_requests FOR DELETE USING (true);
CREATE POLICY "Anyone can update requests" ON join_requests FOR UPDATE USING (true);

-- Posts policies
CREATE POLICY "Anyone can view posts" ON posts FOR SELECT USING (true);
CREATE POLICY "Anyone can create posts" ON posts FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can delete posts" ON posts FOR DELETE USING (true);

-- Post likes policies
CREATE POLICY "Anyone can view likes" ON post_likes FOR SELECT USING (true);
CREATE POLICY "Anyone can like posts" ON post_likes FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can unlike posts" ON post_likes FOR DELETE USING (true);

-- Team landing pages policies
CREATE POLICY "Active pages visible" ON team_landing_pages FOR SELECT USING (is_active = true);
CREATE POLICY "Anyone can manage pages" ON team_landing_pages FOR ALL USING (true);

-- Tasks policies
CREATE POLICY "Anyone can manage tasks" ON tasks FOR ALL USING (true);

-- Task management policies
CREATE POLICY "Anyone can manage columns" ON task_columns FOR ALL USING (true);
CREATE POLICY "Anyone can manage cards" ON task_cards FOR ALL USING (true);
CREATE POLICY "Anyone can manage labels" ON task_labels FOR ALL USING (true);
CREATE POLICY "Anyone can manage card labels" ON task_card_labels FOR ALL USING (true);

-- Tutorial categories policies
CREATE POLICY "Anyone can view categories" ON tutorial_categories FOR SELECT USING (true);

-- Tutorials policies
CREATE POLICY "Approved tutorials visible" ON tutorials FOR SELECT USING (status = 'approved');
CREATE POLICY "Anyone can create tutorials" ON tutorials FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update tutorials" ON tutorials FOR UPDATE USING (true);

-- Tutorial relations policies
CREATE POLICY "Anyone can view relations" ON tutorial_category_relations FOR SELECT USING (true);
CREATE POLICY "Anyone can manage relations" ON tutorial_category_relations FOR ALL USING (true);

-- Tutorial likes policies
CREATE POLICY "Anyone can view tutorial likes" ON tutorial_likes FOR SELECT USING (true);
CREATE POLICY "Anyone can like tutorials" ON tutorial_likes FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can unlike tutorials" ON tutorial_likes FOR DELETE USING (true);

-- Tutorial comments policies
CREATE POLICY "Anyone can view comments" ON tutorial_comments FOR SELECT USING (true);
CREATE POLICY "Anyone can create comments" ON tutorial_comments FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can delete comments" ON tutorial_comments FOR DELETE USING (true);

-- Tutorial images policies
CREATE POLICY "Anyone can view images" ON tutorial_images FOR SELECT USING (true);
CREATE POLICY "Anyone can manage images" ON tutorial_images FOR ALL USING (true);

-- Admin users policies
CREATE POLICY "Anyone can view admins" ON admin_users FOR SELECT USING (true);
