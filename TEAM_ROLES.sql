-- Simple Team Roles System

-- Team Members with Roles
CREATE TABLE IF NOT EXISTS team_member_roles (
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  team_id BIGINT NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'member', -- 'captain', 'mentor', 'member'
  assigned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, team_id)
);

-- Enable RLS
ALTER TABLE team_member_roles ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Anyone can view team member roles" ON team_member_roles FOR SELECT USING (true);
CREATE POLICY "Anyone can manage team member roles" ON team_member_roles FOR ALL USING (true);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_team_member_roles_user ON team_member_roles(user_id);
CREATE INDEX IF NOT EXISTS idx_team_member_roles_team ON team_member_roles(team_id);
CREATE INDEX IF NOT EXISTS idx_team_member_roles_role ON team_member_roles(role);

-- Set team creators as captains
INSERT INTO team_member_roles (user_id, team_id, role)
SELECT "createdBy", id, 'captain'
FROM teams
WHERE NOT EXISTS (
  SELECT 1 FROM team_member_roles 
  WHERE team_member_roles.user_id = teams."createdBy" 
  AND team_member_roles.team_id = teams.id
);
