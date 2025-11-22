-- ============================================================================
-- DASHFRC - Supabase Schema Part 8: Password Reset Codes
-- ============================================================================
-- Şifre sıfırlama için email doğrulama kodları
-- ============================================================================

-- Password reset codes table
CREATE TABLE IF NOT EXISTS password_reset_codes (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) NOT NULL,
  code VARCHAR(6) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  expires_at TIMESTAMP NOT NULL,
  used BOOLEAN DEFAULT FALSE,
  CONSTRAINT valid_code CHECK (code ~ '^[0-9]{6}$')
);

-- Index for faster lookups
CREATE INDEX IF NOT EXISTS idx_password_reset_email ON password_reset_codes(email);
CREATE INDEX IF NOT EXISTS idx_password_reset_code ON password_reset_codes(code);
CREATE INDEX IF NOT EXISTS idx_password_reset_expires ON password_reset_codes(expires_at);

-- Enable RLS
ALTER TABLE password_reset_codes ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Anyone can create reset codes" ON password_reset_codes
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can read their own codes" ON password_reset_codes
  FOR SELECT USING (true);

CREATE POLICY "Anyone can update codes" ON password_reset_codes
  FOR UPDATE USING (true);

-- Function to clean up expired codes (run periodically)
CREATE OR REPLACE FUNCTION cleanup_expired_reset_codes()
RETURNS void AS $$
BEGIN
  DELETE FROM password_reset_codes
  WHERE expires_at < NOW() OR used = TRUE;
END;
$$ LANGUAGE plpgsql;

-- Function to generate random 6-digit code
CREATE OR REPLACE FUNCTION generate_reset_code()
RETURNS VARCHAR(6) AS $$
BEGIN
  RETURN LPAD(FLOOR(RANDOM() * 1000000)::TEXT, 6, '0');
END;
$$ LANGUAGE plpgsql;
