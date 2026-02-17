-- =============================================
-- GAMIFICATION SYSTEM TABLES
-- =============================================

-- 1. XP System Table
-- Tracks user experience points and level
CREATE TABLE IF NOT EXISTS user_xp (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  total_xp INTEGER DEFAULT 0,
  current_level INTEGER DEFAULT 1,
  xp_to_next_level INTEGER DEFAULT 100,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(user_id)
);

-- Enable RLS
ALTER TABLE user_xp ENABLE ROW LEVEL SECURITY;

-- Policies for user_xp
CREATE POLICY "Users can view their own XP" ON user_xp
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own XP" ON user_xp
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Use can insert their own XP init" ON user_xp
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- 2. Achievements Table
-- Tracks badges earned by users
CREATE TABLE IF NOT EXISTS user_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  badge_id TEXT NOT NULL,
  unlocked_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(user_id, badge_id)
);

-- Enable RLS
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;

-- Policies for user_achievements
CREATE POLICY "Users can view their own achievements" ON user_achievements
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own achievements" ON user_achievements
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- 3. Leaderboard View
-- Simplified view for leaderboard queries
CREATE OR REPLACE VIEW leaderboard_view AS
SELECT 
  ux.user_id,
  p.full_name as username,
  p.avatar_url,
  ux.total_xp,
  ux.current_level,
  (SELECT COUNT(*) FROM user_achievements ua WHERE ua.user_id = ux.user_id) as badges_count
FROM user_xp ux
JOIN user_profiles p ON ux.user_id = p.id
ORDER BY ux.total_xp DESC;

-- Note: user_profiles table must exist. If "users" or similar is used, adjust accordingly.
-- Assuming user_profiles based on previous context.

-- 4. Function to initialize gamification profile on new user
-- Can be triggered manually or via database trigger on auth.users
CREATE OR REPLACE FUNCTION initialize_gamification_profile(target_user_id UUID)
RETURNS void AS $$
BEGIN
  INSERT INTO user_xp (user_id, total_xp, current_level, xp_to_next_level)
  VALUES (target_user_id, 0, 1, 100)
  ON CONFLICT (user_id) DO NOTHING;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
