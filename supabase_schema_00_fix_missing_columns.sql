-- ============================================================================
-- DASHFRC - Missing Columns Fix
-- ============================================================================
-- Bu dosyayı RLS hatası alıyorsanız ÖNCE çalıştırın
-- Eksik kolonları ekler
-- ============================================================================

-- Teams tablosuna eksik kolonları ekle
ALTER TABLE teams ADD COLUMN IF NOT EXISTS logo_url TEXT;
ALTER TABLE teams ADD COLUMN IF NOT EXISTS primary_color TEXT DEFAULT '#3B82F6';
ALTER TABLE teams ADD COLUMN IF NOT EXISTS secondary_color TEXT DEFAULT '#8B5CF6';
ALTER TABLE teams ADD COLUMN IF NOT EXISTS is_public BOOLEAN DEFAULT true;

-- Team members tablosuna role kolonu ekle
ALTER TABLE team_members ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'member' CHECK (role IN ('owner', 'admin', 'member'));

-- Join requests tablosuna message kolonu ekle
ALTER TABLE join_requests ADD COLUMN IF NOT EXISTS message TEXT;

-- Mevcut kayıtlar için default değerleri güncelle
UPDATE teams SET is_public = true WHERE is_public IS NULL;
UPDATE teams SET primary_color = '#3B82F6' WHERE primary_color IS NULL;
UPDATE teams SET secondary_color = '#8B5CF6' WHERE secondary_color IS NULL;
UPDATE team_members SET role = 'member' WHERE role IS NULL;

-- Yorumlar
COMMENT ON COLUMN teams.logo_url IS 'Takım logosu URL';
COMMENT ON COLUMN teams.primary_color IS 'Ana marka rengi (hex format)';
COMMENT ON COLUMN teams.secondary_color IS 'İkincil marka rengi (hex format)';
COMMENT ON COLUMN teams.is_public IS 'Takımın herkese açık olup olmadığı';
COMMENT ON COLUMN team_members.role IS 'Üyenin takımdaki rolü: owner, admin, member';
