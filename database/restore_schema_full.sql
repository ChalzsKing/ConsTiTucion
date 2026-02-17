-- 📜 SCRIPT COMPLETO DE RESTAURACIÓN - CONSTIMASTER
-- Fecha: 2025-12-11
-- Descripción: Este script restaura todas las tablas necesarias para la aplicación.
-- Instrucciones: Copia y pega todo este contenido en el SQL Editor de tu nuevo proyecto Supabase.

-- ==============================================================================
-- 0. LIMPIEZA (Corregir duplicados y asegurar estado limpio)
-- ==============================================================================
DROP TABLE IF EXISTS "Questions" CASCADE;
DROP TABLE IF EXISTS questions CASCADE;
DROP TABLE IF EXISTS user_statistics CASCADE;
DROP TABLE IF EXISTS exam_history CASCADE;
DROP TABLE IF EXISTS user_progress CASCADE;
DROP TABLE IF EXISTS daily_activity CASCADE;
DROP TABLE IF EXISTS user_xp CASCADE;
DROP TABLE IF EXISTS user_achievements CASCADE;
DROP TABLE IF EXISTS leaderboard CASCADE;
DROP TABLE IF EXISTS xp_history CASCADE;
DROP TABLE IF EXISTS subscriptions CASCADE;
DROP TABLE IF EXISTS usage_limits CASCADE;
DROP TABLE IF EXISTS payment_history CASCADE;

-- ==============================================================================
-- 1. TABLA CORE: Questions (Preguntas de la Constitución)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS questions ( -- Explicitly using lowercase to standardize

  id SERIAL PRIMARY KEY,
  original_number INTEGER UNIQUE NOT NULL,
  question_text TEXT NOT NULL,
  option_a TEXT NOT NULL,
  option_b TEXT NOT NULL,
  option_c TEXT NOT NULL,
  option_d TEXT NOT NULL,
  correct_answer TEXT NOT NULL, -- 'a', 'b', 'c', 'd'
  mapped_article TEXT, -- Artículo constitucional ("1", "27", "32.1", etc.)
  title_id TEXT, -- Título constitucional ("titulo1", "titulo2", etc.)
  created_at TIMESTAMP DEFAULT NOW()
);

-- Políticas de Seguridad (RLS) para Questions
ALTER TABLE Questions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Questions are publicly readable" ON Questions
FOR SELECT TO public
USING (true);

CREATE POLICY "Only authenticated users can insert questions" ON Questions
FOR INSERT TO authenticated
USING (true);

-- ==============================================================================
-- 2. TABLAS DE ESTADÍSTICAS (Hito 5)
-- ==============================================================================

-- user_statistics
CREATE TABLE IF NOT EXISTS user_statistics (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  total_articles_studied INTEGER DEFAULT 0,
  total_study_time_minutes INTEGER DEFAULT 0,
  current_streak_days INTEGER DEFAULT 0,
  max_streak_days INTEGER DEFAULT 0,
  last_study_date DATE,
  total_exams_taken INTEGER DEFAULT 0,
  total_questions_answered INTEGER DEFAULT 0,
  total_correct_answers INTEGER DEFAULT 0,
  total_incorrect_answers INTEGER DEFAULT 0,
  best_exam_score DECIMAL(5,2) DEFAULT 0.00,
  average_exam_score DECIMAL(5,2) DEFAULT 0.00,
  titles_progress JSONB DEFAULT '{}',
  achievements JSONB DEFAULT '[]',
  total_xp INTEGER DEFAULT 0,
  current_level INTEGER DEFAULT 1,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id)
);

-- exam_history
CREATE TABLE IF NOT EXISTS exam_history (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  exam_type TEXT NOT NULL CHECK (exam_type IN ('article', 'title', 'general')),
  exam_identifier TEXT,
  title_name TEXT,
  total_questions INTEGER NOT NULL,
  correct_answers INTEGER NOT NULL,
  incorrect_answers INTEGER NOT NULL,
  score_percentage DECIMAL(5,2) NOT NULL,
  time_taken_seconds INTEGER,
  started_at TIMESTAMP,
  completed_at TIMESTAMP DEFAULT NOW(),
  questions_data JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

-- user_progress
CREATE TABLE IF NOT EXISTS user_progress (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  article_number INTEGER NOT NULL,
  title_id TEXT NOT NULL,
  article_title TEXT,
  is_completed BOOLEAN DEFAULT FALSE,
  times_studied INTEGER DEFAULT 1,
  total_study_time_seconds INTEGER DEFAULT 0,
  first_studied_at TIMESTAMP DEFAULT NOW(),
  last_studied_at TIMESTAMP DEFAULT NOW(),
  completed_at TIMESTAMP,
  user_notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, article_number)
);

-- daily_activity
CREATE TABLE IF NOT EXISTS daily_activity (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  activity_date DATE NOT NULL,
  articles_studied INTEGER DEFAULT 0,
  exams_taken INTEGER DEFAULT 0,
  questions_answered INTEGER DEFAULT 0,
  correct_answers INTEGER DEFAULT 0,
  study_time_minutes INTEGER DEFAULT 0,
  xp_earned INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, activity_date)
);

-- RLS para estadísticas
ALTER TABLE user_statistics ENABLE ROW LEVEL SECURITY;
ALTER TABLE exam_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_activity ENABLE ROW LEVEL SECURITY;

-- Políticas básicas (Usuario ve sus propios datos)
CREATE POLICY "Users can view their own statistics" ON user_statistics FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own statistics" ON user_statistics FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own statistics" ON user_statistics FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can view their own exam history" ON exam_history FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own exam history" ON exam_history FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own progress" ON user_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own progress" ON user_progress FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own progress" ON user_progress FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can view their own daily activity" ON daily_activity FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own daily activity" ON daily_activity FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own daily activity" ON daily_activity FOR UPDATE USING (auth.uid() = user_id);

-- ==============================================================================
-- 3. TABLAS DE GAMIFICACIÓN (Hito 6)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS user_xp (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  total_xp INTEGER DEFAULT 0 NOT NULL CHECK (total_xp >= 0),
  current_level INTEGER DEFAULT 1 NOT NULL CHECK (current_level >= 1),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE IF NOT EXISTS user_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  badge_id TEXT NOT NULL,
  unlocked_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  xp_earned INTEGER DEFAULT 0 NOT NULL,
  UNIQUE(user_id, badge_id)
);

CREATE TABLE IF NOT EXISTS leaderboard (
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  username TEXT NOT NULL,
  display_name TEXT,
  avatar_url TEXT,
  total_xp INTEGER DEFAULT 0 NOT NULL,
  current_level INTEGER DEFAULT 1 NOT NULL,
  badges_count INTEGER DEFAULT 0 NOT NULL,
  articles_completed INTEGER DEFAULT 0 NOT NULL,
  exams_taken INTEGER DEFAULT 0 NOT NULL,
  current_streak INTEGER DEFAULT 0 NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE IF NOT EXISTS xp_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  xp_amount INTEGER NOT NULL,
  reason TEXT NOT NULL,
  reference_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- RLS Gamificación
ALTER TABLE user_xp ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE leaderboard ENABLE ROW LEVEL SECURITY;
ALTER TABLE xp_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own XP" ON user_xp FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update their own XP" ON user_xp FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own XP" ON user_xp FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own achievements" ON user_achievements FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own achievements" ON user_achievements FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Anyone can view leaderboard" ON leaderboard FOR SELECT TO authenticated, anon USING (true);
CREATE POLICY "Users can update their own leaderboard entry" ON leaderboard FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view their own XP history" ON xp_history FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own XP history" ON xp_history FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ==============================================================================
-- 4. TABLAS DE SUSCRIPCIÓN (Hito 8)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  plan_type TEXT NOT NULL DEFAULT 'free' CHECK (plan_type IN ('free', 'pro', 'annual')),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'canceled', 'expired', 'past_due', 'trialing')),
  stripe_customer_id TEXT UNIQUE,
  stripe_subscription_id TEXT UNIQUE,
  stripe_price_id TEXT,
  current_period_start TIMESTAMP,
  current_period_end TIMESTAMP,
  trial_ends_at TIMESTAMP,
  cancel_at_period_end BOOLEAN DEFAULT FALSE,
  canceled_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id)
);

CREATE TABLE IF NOT EXISTS usage_limits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  period_start DATE NOT NULL,
  period_end DATE NOT NULL,
  general_exams_taken INTEGER DEFAULT 0,
  general_exams_limit INTEGER DEFAULT 5,
  title_exams_count JSONB DEFAULT '{}',
  title_exams_limit INTEGER DEFAULT 1,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, period_start)
);

CREATE TABLE IF NOT EXISTS payment_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  stripe_payment_intent_id TEXT,
  stripe_invoice_id TEXT,
  amount DECIMAL(10,2) NOT NULL,
  currency TEXT DEFAULT 'EUR',
  plan_type TEXT NOT NULL CHECK (plan_type IN ('pro', 'annual')),
  payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('succeeded', 'pending', 'failed', 'refunded')),
  invoice_url TEXT,
  receipt_url TEXT,
  paid_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

-- RLS Suscripción
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE usage_limits ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own subscription" ON subscriptions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own subscription" ON subscriptions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own subscription" ON subscriptions FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can view their own usage limits" ON usage_limits FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own usage limits" ON usage_limits FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own usage limits" ON usage_limits FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can view their own payment history" ON payment_history FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own payment history" ON payment_history FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ==============================================================================
-- 5. FUNCIONES HELPERS Y TRIGGERS
-- ==============================================================================

-- Trigger: create_default_subscription (Suscripción FREE al registrarse)
CREATE OR REPLACE FUNCTION create_default_subscription()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO subscriptions (user_id, plan_type, status)
  VALUES (NEW.id, 'free', 'active')
  ON CONFLICT (user_id) DO NOTHING;

  INSERT INTO usage_limits (
    user_id, period_start, period_end,
    general_exams_taken, general_exams_limit,
    title_exams_count, title_exams_limit
  )
  VALUES (
    NEW.id,
    DATE_TRUNC('month', NOW()),
    DATE_TRUNC('month', NOW()) + INTERVAL '1 month' - INTERVAL '1 day',
    0, 5, '{}', 1
  )
  ON CONFLICT (user_id, period_start) DO NOTHING;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trigger_create_default_subscription ON auth.users;
CREATE TRIGGER trigger_create_default_subscription
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION create_default_subscription();

-- ✅ FIN DEL SCRIPT
