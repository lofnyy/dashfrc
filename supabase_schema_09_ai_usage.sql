-- AI Token Usage Tracking Table
-- This table tracks AI token usage per user for billing/quota purposes

CREATE TABLE IF NOT EXISTS ai_token_usage (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  model VARCHAR(100) NOT NULL,
  prompt_tokens INTEGER NOT NULL DEFAULT 0,
  completion_tokens INTEGER NOT NULL DEFAULT 0,
  total_tokens INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for faster user lookups
CREATE INDEX IF NOT EXISTS idx_ai_token_usage_user_id ON ai_token_usage(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_token_usage_created_at ON ai_token_usage(created_at);

-- User token quota summary (for quick lookups)
CREATE TABLE IF NOT EXISTS user_token_quota (
  user_id BIGINT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  total_tokens_used INTEGER NOT NULL DEFAULT 0,
  quota_limit INTEGER NOT NULL DEFAULT 1000,
  last_reset_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Function to update user quota after token usage
CREATE OR REPLACE FUNCTION update_user_token_quota()
RETURNS TRIGGER AS $$
BEGIN
  -- Insert or update user quota
  INSERT INTO user_token_quota (user_id, total_tokens_used, updated_at)
  VALUES (NEW.user_id, NEW.total_tokens, NOW())
  ON CONFLICT (user_id)
  DO UPDATE SET
    total_tokens_used = user_token_quota.total_tokens_used + NEW.total_tokens,
    updated_at = NOW();
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to automatically update quota when usage is recorded
DROP TRIGGER IF EXISTS trigger_update_user_token_quota ON ai_token_usage;
CREATE TRIGGER trigger_update_user_token_quota
  AFTER INSERT ON ai_token_usage
  FOR EACH ROW
  EXECUTE FUNCTION update_user_token_quota();

-- Function to check if user has exceeded quota
CREATE OR REPLACE FUNCTION check_user_token_quota(p_user_id BIGINT)
RETURNS TABLE (
  has_quota BOOLEAN,
  tokens_used INTEGER,
  quota_limit INTEGER,
  tokens_remaining INTEGER
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    CASE 
      WHEN q.total_tokens_used < q.quota_limit THEN TRUE
      ELSE FALSE
    END as has_quota,
    COALESCE(q.total_tokens_used, 0) as tokens_used,
    COALESCE(q.quota_limit, 1000) as quota_limit,
    GREATEST(COALESCE(q.quota_limit, 1000) - COALESCE(q.total_tokens_used, 0), 0) as tokens_remaining
  FROM user_token_quota q
  WHERE q.user_id = p_user_id
  UNION ALL
  SELECT 
    TRUE as has_quota,
    0 as tokens_used,
    1000 as quota_limit,
    1000 as tokens_remaining
  WHERE NOT EXISTS (SELECT 1 FROM user_token_quota WHERE user_id = p_user_id)
  LIMIT 1;
END;
$$ LANGUAGE plpgsql;

-- Grant admin users unlimited quota (set to very high number)
-- You can run this manually for admin users:
-- UPDATE user_token_quota SET quota_limit = 999999999 WHERE user_id IN (SELECT user_id FROM admin_users);
