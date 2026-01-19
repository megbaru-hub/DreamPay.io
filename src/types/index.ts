// User Types
export interface User {
    id: string;
    phone: string;
    email?: string;
    username?: string;
    avatar_url?: string;
    balance: number;
    total_earned: number;
    total_spent: number;
    is_admin: boolean;
    is_verified: boolean;
    created_at: string;
    updated_at: string;
}

// Dream Types
export type DreamStatus = 'draft' | 'processing' | 'live' | 'flagged' | 'rejected' | 'sold';
export type DreamRarity = 'common' | 'rare' | 'epic' | 'legendary';
export type ContentType = 'safe' | 'mature' | 'flagged';

export interface Dream {
    id: string;
    seller_id: string;
    seller?: User;
    title: string;
    description: string;
    voice_url?: string;
    video_url?: string;
    video_4k_url?: string;
    scene_glb?: string;
    thumbnail_url?: string;
    price: number;
    original_price?: number;
    status: DreamStatus;
    rarity: DreamRarity;
    rarity_score: number;
    emotion_tags: string[];
    category: string;
    duration_seconds?: number;
    view_count: number;
    like_count: number;
    is_premium: boolean;
    is_4k: boolean;
    allows_remix: boolean;
    allows_commercial: boolean;
    moderation_status: ContentType;
    moderation_notes?: string;
    created_at: string;
    updated_at: string;
    published_at?: string;
}

export interface DreamSubmission {
    title: string;
    description: string;
    voice_file?: File;
    price: number;
    category: string;
    emotion_tags: string[];
    is_premium?: boolean;
    allows_remix?: boolean;
}

// Sale Types
export interface Sale {
    id: string;
    dream_id: string;
    dream?: Dream;
    buyer_id: string;
    buyer?: User;
    seller_id: string;
    seller?: User;
    amount: number;
    platform_fee: number;
    seller_earning: number;
    payment_method: 'stripe' | 'solana' | 'telebirr';
    payment_id?: string;
    transaction_hash?: string;
    status: 'pending' | 'completed' | 'refunded' | 'failed';
    created_at: string;
}

// Purchase Types
export interface Purchase {
    id: string;
    dream_id: string;
    dream?: Dream;
    buyer_id: string;
    sale_id: string;
    has_4k_access: boolean;
    has_remix_access: boolean;
    has_commercial_license: boolean;
    created_at: string;
}

// Premium Features
export interface PremiumPurchase {
    id: string;
    user_id: string;
    dream_id: string;
    feature_type: '4k_upgrade' | 'multi_user_session' | 'remix_tool' | 'commercial_license';
    amount: number;
    created_at: string;
}

// Session Types (Multi-user VR)
export interface DreamSession {
    id: string;
    dream_id: string;
    host_id: string;
    max_participants: number;
    current_participants: number;
    price_per_participant: number;
    status: 'scheduled' | 'live' | 'ended';
    scheduled_at?: string;
    started_at?: string;
    ended_at?: string;
}

// Payout Types
export interface Payout {
    id: string;
    user_id: string;
    amount: number;
    method: 'telebirr' | 'stripe' | 'solana';
    destination: string;
    status: 'pending' | 'processing' | 'completed' | 'failed';
    transaction_id?: string;
    created_at: string;
    processed_at?: string;
}

// Moderation Types
export interface ModerationQueue {
    id: string;
    dream_id: string;
    dream?: Dream;
    reason: string;
    auto_flagged: boolean;
    ai_confidence: number;
    reviewed_by?: string;
    reviewed_at?: string;
    decision?: 'approved' | 'rejected';
    notes?: string;
    created_at: string;
}

// Analytics Types
export interface DreamAnalytics {
    dream_id: string;
    total_views: number;
    unique_views: number;
    total_sales: number;
    total_revenue: number;
    avg_rating: number;
    vr_entries: number;
    avg_session_duration: number;
}

export interface UserAnalytics {
    user_id: string;
    total_dreams_listed: number;
    total_sales: number;
    total_earned: number;
    total_spent: number;
    total_purchases: number;
    avg_dream_price: number;
    top_categories: string[];
}

// API Response Types
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    hasMore: boolean;
}

// Filter Types
export interface DreamFilters {
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    rarity?: DreamRarity[];
    status?: DreamStatus;
    search?: string;
    sortBy?: 'newest' | 'price_low' | 'price_high' | 'popular' | 'rarity';
    page?: number;
    limit?: number;
}

// Commission Constants
export const COMMISSION_RATES = {
    PLATFORM_COMMISSION: 0.12, // 12%
    MINTING_FEE: 3, // $3 flat
    PREMIUM_4K_FEE: 10, // $10
    MULTI_USER_SESSION_FEE: 5, // $5 (50/50 split)
    DREAM_REMIX_FEE: 15, // $15
    COMMERCIAL_LICENSE_COMMISSION: 0.20, // 20%
    MINIMUM_PRICE: 5, // $5 floor
    MINIMUM_PAYOUT: 20, // $20 minimum
} as const;

// Category Types
export const DREAM_CATEGORIES = [
    'Adventure',
    'Fantasy',
    'Nightmare',
    'Flying',
    'Romantic',
    'Surreal',
    'Lucid',
    'Prophetic',
    'Abstract',
    'Childhood',
    'Nature',
    'Sci-Fi',
    'Spiritual',
    'Other',
] as const;

export type DreamCategory = typeof DREAM_CATEGORIES[number];

// Emotion Tags
export const EMOTION_TAGS = [
    'Joy',
    'Fear',
    'Wonder',
    'Anxiety',
    'Peace',
    'Excitement',
    'Nostalgia',
    'Mystery',
    'Love',
    'Confusion',
    'Freedom',
    'Power',
    'Vulnerability',
    'Curiosity',
    'Awe',
] as const;

export type EmotionTag = typeof EMOTION_TAGS[number];
