-- DreamPay.io Database Schema
-- Run this in your Supabase SQL Editor

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- USERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    phone TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE,
    username TEXT UNIQUE,
    avatar_url TEXT,
    balance NUMERIC(10, 2) DEFAULT 0 CHECK (balance >= 0),
    total_earned NUMERIC(12, 2) DEFAULT 0,
    total_spent NUMERIC(12, 2) DEFAULT 0,
    is_admin BOOLEAN DEFAULT FALSE,
    is_verified BOOLEAN DEFAULT FALSE,
    bio TEXT,
    website TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- DREAMS TABLE
-- ============================================
CREATE TYPE dream_status AS ENUM ('draft', 'processing', 'live', 'flagged', 'rejected', 'sold');
CREATE TYPE dream_rarity AS ENUM ('common', 'rare', 'epic', 'legendary');
CREATE TYPE content_type AS ENUM ('safe', 'mature', 'flagged');

CREATE TABLE IF NOT EXISTS dreams (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    seller_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    voice_url TEXT,
    video_url TEXT,
    video_4k_url TEXT,
    scene_glb TEXT,
    thumbnail_url TEXT,
    price NUMERIC(8, 2) NOT NULL CHECK (price >= 5),
    original_price NUMERIC(8, 2),
    status dream_status DEFAULT 'processing',
    rarity dream_rarity DEFAULT 'common',
    rarity_score INTEGER DEFAULT 0 CHECK (rarity_score >= 0 AND rarity_score <= 100),
    emotion_tags TEXT[] DEFAULT '{}',
    category TEXT NOT NULL,
    duration_seconds INTEGER,
    view_count INTEGER DEFAULT 0,
    like_count INTEGER DEFAULT 0,
    is_premium BOOLEAN DEFAULT FALSE,
    is_4k BOOLEAN DEFAULT FALSE,
    allows_remix BOOLEAN DEFAULT TRUE,
    allows_commercial BOOLEAN DEFAULT FALSE,
    moderation_status content_type DEFAULT 'safe',
    moderation_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    published_at TIMESTAMPTZ
);

-- Create index for faster queries
CREATE INDEX idx_dreams_seller ON dreams(seller_id);
CREATE INDEX idx_dreams_status ON dreams(status);
CREATE INDEX idx_dreams_category ON dreams(category);
CREATE INDEX idx_dreams_rarity ON dreams(rarity);
CREATE INDEX idx_dreams_price ON dreams(price);
CREATE INDEX idx_dreams_created ON dreams(created_at DESC);

-- ============================================
-- SALES TABLE
-- ============================================
CREATE TYPE sale_status AS ENUM ('pending', 'completed', 'refunded', 'failed');
CREATE TYPE payment_method AS ENUM ('stripe', 'solana', 'telebirr');

CREATE TABLE IF NOT EXISTS sales (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    dream_id UUID NOT NULL REFERENCES dreams(id) ON DELETE SET NULL,
    buyer_id UUID NOT NULL REFERENCES users(id) ON DELETE SET NULL,
    seller_id UUID NOT NULL REFERENCES users(id) ON DELETE SET NULL,
    amount NUMERIC(8, 2) NOT NULL,
    platform_fee NUMERIC(8, 2) NOT NULL,
    seller_earning NUMERIC(8, 2) NOT NULL,
    payment_method payment_method NOT NULL,
    payment_id TEXT,
    transaction_hash TEXT,
    status sale_status DEFAULT 'pending',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_sales_dream ON sales(dream_id);
CREATE INDEX idx_sales_buyer ON sales(buyer_id);
CREATE INDEX idx_sales_seller ON sales(seller_id);
CREATE INDEX idx_sales_status ON sales(status);

-- ============================================
-- PURCHASES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS purchases (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    dream_id UUID NOT NULL REFERENCES dreams(id) ON DELETE CASCADE,
    buyer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    sale_id UUID REFERENCES sales(id) ON DELETE SET NULL,
    has_4k_access BOOLEAN DEFAULT FALSE,
    has_remix_access BOOLEAN DEFAULT FALSE,
    has_commercial_license BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(dream_id, buyer_id)
);

CREATE INDEX idx_purchases_buyer ON purchases(buyer_id);
CREATE INDEX idx_purchases_dream ON purchases(dream_id);

-- ============================================
-- PREMIUM PURCHASES TABLE
-- ============================================
CREATE TYPE premium_feature AS ENUM ('4k_upgrade', 'multi_user_session', 'remix_tool', 'commercial_license');

CREATE TABLE IF NOT EXISTS premium_purchases (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    dream_id UUID NOT NULL REFERENCES dreams(id) ON DELETE CASCADE,
    feature_type premium_feature NOT NULL,
    amount NUMERIC(8, 2) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- DREAM SESSIONS TABLE (Multi-user VR)
-- ============================================
CREATE TYPE session_status AS ENUM ('scheduled', 'live', 'ended');

CREATE TABLE IF NOT EXISTS dream_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    dream_id UUID NOT NULL REFERENCES dreams(id) ON DELETE CASCADE,
    host_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    max_participants INTEGER DEFAULT 10,
    current_participants INTEGER DEFAULT 0,
    price_per_participant NUMERIC(8, 2) NOT NULL,
    status session_status DEFAULT 'scheduled',
    scheduled_at TIMESTAMPTZ,
    started_at TIMESTAMPTZ,
    ended_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- PAYOUTS TABLE
-- ============================================
CREATE TYPE payout_status AS ENUM ('pending', 'processing', 'completed', 'failed');

CREATE TABLE IF NOT EXISTS payouts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    amount NUMERIC(10, 2) NOT NULL CHECK (amount >= 20),
    method payment_method NOT NULL,
    destination TEXT NOT NULL,
    status payout_status DEFAULT 'pending',
    transaction_id TEXT,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    processed_at TIMESTAMPTZ
);

CREATE INDEX idx_payouts_user ON payouts(user_id);
CREATE INDEX idx_payouts_status ON payouts(status);

-- ============================================
-- MODERATION QUEUE TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS moderation_queue (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    dream_id UUID NOT NULL REFERENCES dreams(id) ON DELETE CASCADE,
    reason TEXT NOT NULL,
    auto_flagged BOOLEAN DEFAULT FALSE,
    ai_confidence NUMERIC(3, 2) DEFAULT 0,
    reviewed_by UUID REFERENCES users(id),
    reviewed_at TIMESTAMPTZ,
    decision TEXT,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_moderation_dream ON moderation_queue(dream_id);
CREATE INDEX idx_moderation_reviewed ON moderation_queue(reviewed_at);

-- ============================================
-- LIKES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS likes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    dream_id UUID NOT NULL REFERENCES dreams(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, dream_id)
);

-- ============================================
-- VIEWS TABLE (for analytics)
-- ============================================
CREATE TABLE IF NOT EXISTS dream_views (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    dream_id UUID NOT NULL REFERENCES dreams(id) ON DELETE CASCADE,
    viewer_id UUID REFERENCES users(id) ON DELETE SET NULL,
    ip_hash TEXT, -- Hashed IP for anonymous tracking
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_views_dream ON dream_views(dream_id);
CREATE INDEX idx_views_date ON dream_views(created_at);

-- ============================================
-- HELPER FUNCTIONS
-- ============================================

-- Function to increment user balance
CREATE OR REPLACE FUNCTION increment_balance(user_id UUID, amount NUMERIC)
RETURNS VOID AS $$
BEGIN
    UPDATE users
    SET balance = balance + amount,
        updated_at = NOW()
    WHERE id = user_id;
END;
$$ LANGUAGE plpgsql;

-- Function to decrement user balance
CREATE OR REPLACE FUNCTION decrement_balance(user_id UUID, amount NUMERIC)
RETURNS VOID AS $$
BEGIN
    UPDATE users
    SET balance = GREATEST(balance - amount, 0),
        updated_at = NOW()
    WHERE id = user_id;
END;
$$ LANGUAGE plpgsql;

-- Function to increment total earned
CREATE OR REPLACE FUNCTION increment_total_earned(user_id UUID, amount NUMERIC)
RETURNS VOID AS $$
BEGIN
    UPDATE users
    SET total_earned = total_earned + amount,
        updated_at = NOW()
    WHERE id = user_id;
END;
$$ LANGUAGE plpgsql;

-- Function to increment total spent
CREATE OR REPLACE FUNCTION increment_total_spent(user_id UUID, amount NUMERIC)
RETURNS VOID AS $$
BEGIN
    UPDATE users
    SET total_spent = total_spent + amount,
        updated_at = NOW()
    WHERE id = user_id;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE dreams ENABLE ROW LEVEL SECURITY;
ALTER TABLE sales ENABLE ROW LEVEL SECURITY;
ALTER TABLE purchases ENABLE ROW LEVEL SECURITY;
ALTER TABLE payouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE moderation_queue ENABLE ROW LEVEL SECURITY;
ALTER TABLE likes ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view their own profile" ON users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON users
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Public users table" ON users
    FOR SELECT USING (true);

-- Dreams policies
CREATE POLICY "Anyone can view live dreams" ON dreams
    FOR SELECT USING (status = 'live');

CREATE POLICY "Sellers can view their own dreams" ON dreams
    FOR SELECT USING (seller_id = auth.uid());

CREATE POLICY "Sellers can insert dreams" ON dreams
    FOR INSERT WITH CHECK (seller_id = auth.uid());

CREATE POLICY "Sellers can update their own dreams" ON dreams
    FOR UPDATE USING (seller_id = auth.uid());

-- Sales policies
CREATE POLICY "Buyers and sellers can view their sales" ON sales
    FOR SELECT USING (buyer_id = auth.uid() OR seller_id = auth.uid());

-- Purchases policies
CREATE POLICY "Buyers can view their purchases" ON purchases
    FOR SELECT USING (buyer_id = auth.uid());

-- Payouts policies
CREATE POLICY "Users can view their own payouts" ON payouts
    FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can request payouts" ON payouts
    FOR INSERT WITH CHECK (user_id = auth.uid());

-- Likes policies
CREATE POLICY "Anyone can view likes" ON likes
    FOR SELECT USING (true);

CREATE POLICY "Users can like/unlike" ON likes
    FOR ALL USING (user_id = auth.uid());

-- ============================================
-- TRIGGERS
-- ============================================

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER dreams_updated_at
    BEFORE UPDATE ON dreams
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Update like count on dreams
CREATE OR REPLACE FUNCTION update_dream_like_count()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE dreams SET like_count = like_count + 1 WHERE id = NEW.dream_id;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE dreams SET like_count = like_count - 1 WHERE id = OLD.dream_id;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_like_count
    AFTER INSERT OR DELETE ON likes
    FOR EACH ROW EXECUTE FUNCTION update_dream_like_count();

-- ============================================
-- SEED DATA (Optional - for testing)
-- ============================================

-- Create admin user (update phone number as needed)
-- INSERT INTO users (phone, username, is_admin, is_verified)
-- VALUES ('+251912345678', 'admin', true, true);

COMMENT ON TABLE users IS 'DreamPay user accounts';
COMMENT ON TABLE dreams IS 'Dream listings with AI-generated content';
COMMENT ON TABLE sales IS 'Dream purchase transactions';
COMMENT ON TABLE purchases IS 'User dream ownership records';
COMMENT ON TABLE payouts IS 'Seller payout requests';
COMMENT ON TABLE moderation_queue IS 'Content moderation review queue';
