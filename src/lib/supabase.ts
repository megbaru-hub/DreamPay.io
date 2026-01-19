import { createClient } from '@supabase/supabase-js'
import type { User, Dream, Sale, Purchase, Payout, ModerationQueue } from '@/types'

// Supabase Database Types
export interface Database {
    public: {
        Tables: {
            users: {
                Row: User
                Insert: Omit<User, 'id' | 'created_at' | 'updated_at'>
                Update: Partial<Omit<User, 'id'>>
            }
            dreams: {
                Row: Dream
                Insert: Omit<Dream, 'id' | 'created_at' | 'updated_at'>
                Update: Partial<Omit<Dream, 'id'>>
            }
            sales: {
                Row: Sale
                Insert: Omit<Sale, 'id' | 'created_at'>
                Update: Partial<Omit<Sale, 'id'>>
            }
            purchases: {
                Row: Purchase
                Insert: Omit<Purchase, 'id' | 'created_at'>
                Update: Partial<Omit<Purchase, 'id'>>
            }
            payouts: {
                Row: Payout
                Insert: Omit<Payout, 'id' | 'created_at'>
                Update: Partial<Omit<Payout, 'id'>>
            }
            moderation_queue: {
                Row: ModerationQueue
                Insert: Omit<ModerationQueue, 'id' | 'created_at'>
                Update: Partial<Omit<ModerationQueue, 'id'>>
            }
        }
    }
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder'

// Client-side Supabase instance
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
    auth: {
        autoRefreshToken: typeof window !== 'undefined',
        persistSession: typeof window !== 'undefined',
        detectSessionInUrl: typeof window !== 'undefined',
    },
})

// Server-side Supabase instance (with service role key)
export const createServerSupabaseClient = () => {
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder'
    return createClient<Database>(supabaseUrl, serviceRoleKey, {
        auth: {
            autoRefreshToken: false,
            persistSession: false,
        },
    })
}

// Storage bucket names
export const STORAGE_BUCKETS = {
    DREAM_VIDEOS: 'dream-videos',
    DREAM_THUMBNAILS: 'dream-thumbnails',
    DREAM_SCENES: 'dream-scenes',
    VOICE_RECORDINGS: 'voice-recordings',
    USER_AVATARS: 'user-avatars',
} as const

// Helper to get public URL for storage files
export const getStorageUrl = (bucket: string, path: string): string => {
    return `${supabaseUrl}/storage/v1/object/public/${bucket}/${path}`
}

// Upload file to storage
export const uploadFile = async (
    bucket: string,
    path: string,
    file: File | Blob,
    options?: { upsert?: boolean; contentType?: string }
): Promise<{ url: string | null; error: Error | null }> => {
    try {
        const { error } = await supabase.storage
            .from(bucket)
            .upload(path, file, {
                cacheControl: '3600',
                upsert: options?.upsert ?? false,
                contentType: options?.contentType,
            })

        if (error) throw error

        return { url: getStorageUrl(bucket, path), error: null }
    } catch (error) {
        return { url: null, error: error as Error }
    }
}

// Delete file from storage
export const deleteFile = async (
    bucket: string,
    path: string
): Promise<{ success: boolean; error: Error | null }> => {
    try {
        const { error } = await supabase.storage.from(bucket).remove([path])
        if (error) throw error
        return { success: true, error: null }
    } catch (error) {
        return { success: false, error: error as Error }
    }
}
