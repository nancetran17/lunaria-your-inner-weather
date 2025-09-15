-- Lunaria Database Schema
-- PostgreSQL database schema for the Lunaria journaling app

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    subscription_tier VARCHAR(20) DEFAULT 'free' CHECK (subscription_tier IN ('free', 'premium')),
    subscription_status VARCHAR(20) DEFAULT 'active' CHECK (subscription_status IN ('active', 'cancelled', 'expired')),
    subscription_end_date TIMESTAMP WITH TIME ZONE,
    stripe_customer_id VARCHAR(255) UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_login_at TIMESTAMP WITH TIME ZONE,
    preferences JSONB DEFAULT '{
        "theme": "cosmic",
        "notifications": true,
        "ai_personality": "sage",
        "privacy_level": "private"
    }'::jsonb
);

-- Entries table
CREATE TABLE entries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    mood INTEGER NOT NULL CHECK (mood >= 1 AND mood <= 10),
    emotions TEXT[] DEFAULT '{}',
    context JSONB DEFAULT '{}'::jsonb,
    privacy_level VARCHAR(20) DEFAULT 'private' CHECK (privacy_level IN ('private', 'friends', 'public')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    ai_processed BOOLEAN DEFAULT FALSE,
    word_count INTEGER DEFAULT 0,
    reading_time_minutes INTEGER DEFAULT 0
);

-- Insights table
CREATE TABLE insights (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    entry_id UUID NOT NULL REFERENCES entries(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    llm_provider VARCHAR(20) NOT NULL CHECK (llm_provider IN ('openai', 'anthropic', 'google')),
    llm_model VARCHAR(100) NOT NULL,
    insight_type VARCHAR(20) NOT NULL CHECK (insight_type IN ('reflection', 'pattern', 'advice', 'question', 'encouragement')),
    content TEXT NOT NULL,
    confidence_score DECIMAL(3,2) NOT NULL CHECK (confidence_score >= 0 AND confidence_score <= 1),
    tags TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    user_feedback VARCHAR(20) CHECK (user_feedback IN ('helpful', 'not_helpful', 'neutral')),
    is_favorite BOOLEAN DEFAULT FALSE
);

-- Subscriptions table
CREATE TABLE subscriptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    stripe_subscription_id VARCHAR(255) UNIQUE NOT NULL,
    stripe_customer_id VARCHAR(255) NOT NULL,
    status VARCHAR(20) NOT NULL CHECK (status IN ('active', 'cancelled', 'past_due', 'unpaid', 'incomplete', 'trialing')),
    current_period_start TIMESTAMP WITH TIME ZONE NOT NULL,
    current_period_end TIMESTAMP WITH TIME ZONE NOT NULL,
    cancel_at_period_end BOOLEAN DEFAULT FALSE,
    cancelled_at TIMESTAMP WITH TIME ZONE,
    trial_start TIMESTAMP WITH TIME ZONE,
    trial_end TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    metadata JSONB DEFAULT '{}'::jsonb
);

-- Indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_stripe_customer_id ON users(stripe_customer_id);
CREATE INDEX idx_users_subscription_tier ON users(subscription_tier);
CREATE INDEX idx_users_subscription_status ON users(subscription_status);

CREATE INDEX idx_entries_user_id ON entries(user_id);
CREATE INDEX idx_entries_created_at ON entries(created_at DESC);
CREATE INDEX idx_entries_mood ON entries(mood);
CREATE INDEX idx_entries_privacy_level ON entries(privacy_level);
CREATE INDEX idx_entries_ai_processed ON entries(ai_processed);
CREATE INDEX idx_entries_emotions ON entries USING GIN(emotions);
CREATE INDEX idx_entries_context ON entries USING GIN(context);

CREATE INDEX idx_insights_entry_id ON insights(entry_id);
CREATE INDEX idx_insights_user_id ON insights(user_id);
CREATE INDEX idx_insights_created_at ON insights(created_at DESC);
CREATE INDEX idx_insights_llm_provider ON insights(llm_provider);
CREATE INDEX idx_insights_insight_type ON insights(insight_type);
CREATE INDEX idx_insights_confidence_score ON insights(confidence_score);
CREATE INDEX idx_insights_user_feedback ON insights(user_feedback);
CREATE INDEX idx_insights_is_favorite ON insights(is_favorite);
CREATE INDEX idx_insights_tags ON insights USING GIN(tags);

CREATE INDEX idx_subscriptions_user_id ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_stripe_subscription_id ON subscriptions(stripe_subscription_id);
CREATE INDEX idx_subscriptions_stripe_customer_id ON subscriptions(stripe_customer_id);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);
CREATE INDEX idx_subscriptions_current_period_end ON subscriptions(current_period_end);
CREATE INDEX idx_subscriptions_created_at ON subscriptions(created_at DESC);

-- Triggers to automatically update updated_at timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_entries_updated_at BEFORE UPDATE ON entries
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_insights_updated_at BEFORE UPDATE ON insights
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_subscriptions_updated_at BEFORE UPDATE ON subscriptions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to automatically calculate word count and reading time for entries
CREATE OR REPLACE FUNCTION calculate_entry_metrics()
RETURNS TRIGGER AS $$
BEGIN
    -- Calculate word count (simple whitespace-based counting)
    NEW.word_count := array_length(string_to_array(trim(NEW.content), ' '), 1);
    
    -- Calculate reading time (200 words per minute average)
    NEW.reading_time_minutes := GREATEST(1, CEIL(NEW.word_count::DECIMAL / 200));
    
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER calculate_entry_metrics_trigger BEFORE INSERT OR UPDATE ON entries
    FOR EACH ROW EXECUTE FUNCTION calculate_entry_metrics();

-- Views for common queries
CREATE VIEW user_entry_stats AS
SELECT 
    u.id as user_id,
    u.email,
    u.first_name,
    u.last_name,
    u.subscription_tier,
    COUNT(e.id) as total_entries,
    AVG(e.mood) as average_mood,
    SUM(e.word_count) as total_words,
    SUM(e.reading_time_minutes) as total_reading_time,
    MAX(e.created_at) as last_entry_date,
    MIN(e.created_at) as first_entry_date
FROM users u
LEFT JOIN entries e ON u.id = e.user_id
GROUP BY u.id, u.email, u.first_name, u.last_name, u.subscription_tier;

CREATE VIEW user_insight_stats AS
SELECT 
    u.id as user_id,
    u.email,
    u.first_name,
    u.last_name,
    COUNT(i.id) as total_insights,
    AVG(i.confidence_score) as average_confidence,
    COUNT(CASE WHEN i.user_feedback = 'helpful' THEN 1 END) as helpful_insights,
    COUNT(CASE WHEN i.user_feedback = 'not_helpful' THEN 1 END) as not_helpful_insights,
    COUNT(CASE WHEN i.is_favorite = true THEN 1 END) as favorite_insights
FROM users u
LEFT JOIN insights i ON u.id = i.user_id
GROUP BY u.id, u.email, u.first_name, u.last_name;

-- Sample data for development/testing
INSERT INTO users (email, password_hash, first_name, last_name, subscription_tier) VALUES
('demo@lunaria.com', '$2b$10$example_hash', 'Demo', 'User', 'premium'),
('test@lunaria.com', '$2b$10$example_hash', 'Test', 'User', 'free');

-- Sample entries
INSERT INTO entries (user_id, content, mood, emotions, context, privacy_level) 
SELECT 
    u.id,
    'Today I feel grateful for the small moments of joy that brightened my day. The morning coffee tasted especially good, and I had a wonderful conversation with a friend.',
    8,
    ARRAY['grateful', 'joyful', 'content'],
    '{"location": "home", "weather": "sunny", "time_of_day": "evening", "activity": "reflection"}'::jsonb,
    'private'
FROM users u WHERE u.email = 'demo@lunaria.com';

INSERT INTO entries (user_id, content, mood, emotions, context, privacy_level) 
SELECT 
    u.id,
    'Feeling a bit overwhelmed with work today. The deadlines are piling up and I''m struggling to find balance.',
    4,
    ARRAY['overwhelmed', 'stressed', 'anxious'],
    '{"location": "office", "weather": "cloudy", "time_of_day": "afternoon", "activity": "work"}'::jsonb,
    'private'
FROM users u WHERE u.email = 'demo@lunaria.com';

-- Sample insights
INSERT INTO insights (entry_id, user_id, llm_provider, llm_model, insight_type, content, confidence_score, tags)
SELECT 
    e.id,
    e.user_id,
    'openai',
    'gpt-4',
    'reflection',
    'Your gratitude practice seems to be working well. Notice how you''re finding joy in simple moments - this is a powerful mindfulness technique.',
    0.85,
    ARRAY['gratitude', 'mindfulness', 'positive-thinking']
FROM entries e 
JOIN users u ON e.user_id = u.id 
WHERE u.email = 'demo@lunaria.com' 
ORDER BY e.created_at DESC 
LIMIT 1;

-- Grant permissions (adjust as needed for your setup)
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO lunaria_user;
-- GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO lunaria_user;
-- GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO lunaria_user;


