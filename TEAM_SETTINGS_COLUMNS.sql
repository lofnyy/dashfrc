-- Add new columns to teams table for settings

-- Logo URL
ALTER TABLE teams ADD COLUMN IF NOT EXISTS logo_url TEXT;

-- Colors
ALTER TABLE teams ADD COLUMN IF NOT EXISTS primary_color TEXT DEFAULT '#3B82F6';
ALTER TABLE teams ADD COLUMN IF NOT EXISTS secondary_color TEXT DEFAULT '#8B5CF6';

-- Privacy
ALTER TABLE teams ADD COLUMN IF NOT EXISTS is_public BOOLEAN DEFAULT true;

-- Comment for documentation
COMMENT ON COLUMN teams.logo_url IS 'URL of the team logo image';
COMMENT ON COLUMN teams.primary_color IS 'Primary brand color in hex format';
COMMENT ON COLUMN teams.secondary_color IS 'Secondary brand color in hex format';
COMMENT ON COLUMN teams.is_public IS 'Whether the team is visible to non-members';
