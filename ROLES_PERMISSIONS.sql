-- Roles and Permissions System

-- Team Roles
CREATE TABLE IF NOT EXISTS team_roles (
  id BIGSERIAL PRIMARY KEY,
  team_id BIGINT NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  color TEXT DEFAULT '#3B82F6',
  description TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(team_id, name)
);

-- Role Permissions
CREATE TABLE IF NOT EXISTS role_permissions (
  id BIGSERIAL PRIMARY KEY,
  role_id BIGINT NOT NULL REFERENCES team_roles(id) ON DELETE CASCADE,
  permission_key TEXT NOT NULL,
  permission_value BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- User Roles (many-to-many)
CREATE TABLE IF NOT EXISTS user_team_roles (
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  team_id BIGINT NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  role_id BIGINT NOT NULL REFERENCES team_roles(id) ON DELETE CASCADE,
  assigned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, team_id, role_id)
);

-- Enable RLS
ALTER TABLE team_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE role_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_team_roles ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Anyone can view team roles" ON team_roles FOR SELECT USING (true);
CREATE POLICY "Anyone can manage team roles" ON team_roles FOR ALL USING (true);

CREATE POLICY "Anyone can view role permissions" ON role_permissions FOR SELECT USING (true);
CREATE POLICY "Anyone can manage role permissions" ON role_permissions FOR ALL USING (true);

CREATE POLICY "Anyone can view user roles" ON user_team_roles FOR SELECT USING (true);
CREATE POLICY "Anyone can manage user roles" ON user_team_roles FOR ALL USING (true);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_team_roles_team ON team_roles(team_id);
CREATE INDEX IF NOT EXISTS idx_role_permissions_role ON role_permissions(role_id);
CREATE INDEX IF NOT EXISTS idx_user_team_roles_user ON user_team_roles(user_id);
CREATE INDEX IF NOT EXISTS idx_user_team_roles_team ON user_team_roles(team_id);
CREATE INDEX IF NOT EXISTS idx_user_team_roles_role ON user_team_roles(role_id);

-- Trigger for updated_at
CREATE OR REPLACE FUNCTION update_team_roles_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS team_roles_updated_at ON team_roles;
CREATE TRIGGER team_roles_updated_at
  BEFORE UPDATE ON team_roles
  FOR EACH ROW
  EXECUTE FUNCTION update_team_roles_updated_at();

-- Default roles for existing teams
-- Admin role
INSERT INTO team_roles (team_id, name, color, description)
SELECT id, 'Admin', '#EF4444', 'Tam yetki - Tüm işlemleri yapabilir'
FROM teams
WHERE NOT EXISTS (
  SELECT 1 FROM team_roles WHERE team_roles.team_id = teams.id AND name = 'Admin'
);

-- Moderator role
INSERT INTO team_roles (team_id, name, color, description)
SELECT id, 'Moderatör', '#F59E0B', 'Görevleri yönetebilir, üyeleri düzenleyemez'
FROM teams
WHERE NOT EXISTS (
  SELECT 1 FROM team_roles WHERE team_roles.team_id = teams.id AND name = 'Moderatör'
);

-- Member role
INSERT INTO team_roles (team_id, name, color, description)
SELECT id, 'Üye', '#3B82F6', 'Temel yetkiler - Görevleri görüntüleyebilir'
FROM teams
WHERE NOT EXISTS (
  SELECT 1 FROM team_roles WHERE team_roles.team_id = teams.id AND name = 'Üye'
);

-- Default permissions for Admin role
INSERT INTO role_permissions (role_id, permission_key, permission_value)
SELECT tr.id, 'manage_team', true
FROM team_roles tr
WHERE tr.name = 'Admin'
AND NOT EXISTS (
  SELECT 1 FROM role_permissions rp 
  WHERE rp.role_id = tr.id AND rp.permission_key = 'manage_team'
);

INSERT INTO role_permissions (role_id, permission_key, permission_value)
SELECT tr.id, 'manage_members', true
FROM team_roles tr
WHERE tr.name = 'Admin'
AND NOT EXISTS (
  SELECT 1 FROM role_permissions rp 
  WHERE rp.role_id = tr.id AND rp.permission_key = 'manage_members'
);

INSERT INTO role_permissions (role_id, permission_key, permission_value)
SELECT tr.id, 'manage_tasks', true
FROM team_roles tr
WHERE tr.name = 'Admin'
AND NOT EXISTS (
  SELECT 1 FROM role_permissions rp 
  WHERE rp.role_id = tr.id AND rp.permission_key = 'manage_tasks'
);

INSERT INTO role_permissions (role_id, permission_key, permission_value)
SELECT tr.id, 'manage_posts', true
FROM team_roles tr
WHERE tr.name = 'Admin'
AND NOT EXISTS (
  SELECT 1 FROM role_permissions rp 
  WHERE rp.role_id = tr.id AND rp.permission_key = 'manage_posts'
);

-- Default permissions for Moderator role
INSERT INTO role_permissions (role_id, permission_key, permission_value)
SELECT tr.id, 'manage_tasks', true
FROM team_roles tr
WHERE tr.name = 'Moderatör'
AND NOT EXISTS (
  SELECT 1 FROM role_permissions rp 
  WHERE rp.role_id = tr.id AND rp.permission_key = 'manage_tasks'
);

INSERT INTO role_permissions (role_id, permission_key, permission_value)
SELECT tr.id, 'manage_posts', true
FROM team_roles tr
WHERE tr.name = 'Moderatör'
AND NOT EXISTS (
  SELECT 1 FROM role_permissions rp 
  WHERE rp.role_id = tr.id AND rp.permission_key = 'manage_posts'
);

-- Default permissions for Member role
INSERT INTO role_permissions (role_id, permission_key, permission_value)
SELECT tr.id, 'view_tasks', true
FROM team_roles tr
WHERE tr.name = 'Üye'
AND NOT EXISTS (
  SELECT 1 FROM role_permissions rp 
  WHERE rp.role_id = tr.id AND rp.permission_key = 'view_tasks'
);

INSERT INTO role_permissions (role_id, permission_key, permission_value)
SELECT tr.id, 'create_posts', true
FROM team_roles tr
WHERE tr.name = 'Üye'
AND NOT EXISTS (
  SELECT 1 FROM role_permissions rp 
  WHERE rp.role_id = tr.id AND rp.permission_key = 'create_posts'
);
