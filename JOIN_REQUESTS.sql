-- Join Requests Table
CREATE TABLE IF NOT EXISTS join_requests (
  id BIGSERIAL PRIMARY KEY,
  team_id BIGINT NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(team_id, user_id, status) -- Prevent duplicate pending requests
);

-- Enable RLS
ALTER TABLE join_requests ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Anyone can view join requests" ON join_requests;
DROP POLICY IF EXISTS "Anyone can create requests" ON join_requests;
DROP POLICY IF EXISTS "Anyone can delete requests" ON join_requests;
DROP POLICY IF EXISTS "Anyone can update requests" ON join_requests;
DROP POLICY IF EXISTS "Team owners can view requests" ON join_requests;
DROP POLICY IF EXISTS "Users can view own requests" ON join_requests;
DROP POLICY IF EXISTS "Users can create requests" ON join_requests;
DROP POLICY IF EXISTS "Users can delete own pending requests" ON join_requests;
DROP POLICY IF EXISTS "Team owners can update requests" ON join_requests;

-- Policies (without auth.uid() - we handle auth in the app layer)
-- Allow all authenticated users to view requests
CREATE POLICY "Anyone can view join requests" ON join_requests
  FOR SELECT
  USING (true);

-- Allow all authenticated users to insert requests
CREATE POLICY "Anyone can create requests" ON join_requests
  FOR INSERT
  WITH CHECK (true);

-- Allow all authenticated users to delete requests
CREATE POLICY "Anyone can delete requests" ON join_requests
  FOR DELETE
  USING (true);

-- Allow all authenticated users to update requests
CREATE POLICY "Anyone can update requests" ON join_requests
  FOR UPDATE
  USING (true);

-- Indexes for performance
CREATE INDEX idx_join_requests_team ON join_requests(team_id);
CREATE INDEX idx_join_requests_user ON join_requests(user_id);
CREATE INDEX idx_join_requests_status ON join_requests(status);
CREATE INDEX idx_join_requests_team_status ON join_requests(team_id, status);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_join_requests_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-update updated_at
CREATE TRIGGER join_requests_updated_at
  BEFORE UPDATE ON join_requests
  FOR EACH ROW
  EXECUTE FUNCTION update_join_requests_updated_at();
