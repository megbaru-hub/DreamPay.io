import { NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase'
import type { Dream, DreamFilters, PaginatedResponse } from '@/types'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url)

        // Parse query params
        const page = parseInt(searchParams.get('page') || '1')
        const limit = parseInt(searchParams.get('limit') || '20')
        const category = searchParams.get('category')
        const rarity = searchParams.get('rarity')?.split(',')
        const minPrice = searchParams.get('minPrice')
        const maxPrice = searchParams.get('maxPrice')
        const search = searchParams.get('search')
        const sortBy = searchParams.get('sortBy') || 'newest'
        const status = searchParams.get('status') || 'live'

        const supabase = createServerSupabaseClient()

        // Build query
        let query = supabase
            .from('dreams')
            .select('*, seller:users(id, username, avatar_url)', { count: 'exact' })
            .eq('status', status)

        // Apply filters
        if (category) {
            query = query.eq('category', category)
        }

        if (rarity && rarity.length > 0) {
            query = query.in('rarity', rarity)
        }

        if (minPrice) {
            query = query.gte('price', parseFloat(minPrice))
        }

        if (maxPrice) {
            query = query.lte('price', parseFloat(maxPrice))
        }

        if (search) {
            query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%`)
        }

        // Apply sorting
        switch (sortBy) {
            case 'newest':
                query = query.order('created_at', { ascending: false })
                break
            case 'popular':
                query = query.order('view_count', { ascending: false })
                break
            case 'price_low':
                query = query.order('price', { ascending: true })
                break
            case 'price_high':
                query = query.order('price', { ascending: false })
                break
            case 'rarity':
                query = query.order('rarity_score', { ascending: false })
                break
            default:
                query = query.order('created_at', { ascending: false })
        }

        // Pagination
        const offset = (page - 1) * limit
        query = query.range(offset, offset + limit - 1)

        const { data, error, count } = await query

        if (error) {
            throw error
        }

        const response: PaginatedResponse<Dream> = {
            data: data || [],
            total: count || 0,
            page,
            limit,
            hasMore: count ? offset + limit < count : false,
        }

        return NextResponse.json(response)
    } catch (error) {
        console.error('Error fetching dreams:', error)
        return NextResponse.json(
            { error: 'Failed to fetch dreams' },
            { status: 500 }
        )
    }
}

export async function POST(request: Request) {
    try {
        const supabase = createServerSupabaseClient()

        // Get authenticated user
        const { data: { user }, error: authError } = await supabase.auth.getUser()

        if (authError || !user) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            )
        }

        const body = await request.json()

        const {
            title,
            description,
            voice_url,
            category,
            emotion_tags,
            price,
            is_premium,
            allows_remix,
        } = body

        // Validate required fields
        if (!title || !description || !category || !price) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            )
        }

        // Validate price
        if (price < 5) {
            return NextResponse.json(
                { error: 'Minimum price is $5' },
                { status: 400 }
            )
        }

        // Calculate rarity
        const wordCount = description.split(/\s+/).length
        let rarityScore = 0

        if (wordCount > 500) rarityScore += 40
        else if (wordCount > 300) rarityScore += 30
        else if (wordCount > 150) rarityScore += 20
        else if (wordCount > 75) rarityScore += 10

        rarityScore += Math.min((emotion_tags?.length || 0) * 5, 25)

        const rareCategorites = ['Lucid', 'Prophetic', 'Spiritual']
        const epicCategories = ['Abstract', 'Surreal']

        if (rareCategorites.includes(category)) rarityScore += 15
        if (epicCategories.includes(category)) rarityScore += 10

        rarityScore = Math.min(Math.max(rarityScore, 0), 100)

        let rarity: 'common' | 'rare' | 'epic' | 'legendary' = 'common'
        if (rarityScore >= 80) rarity = 'legendary'
        else if (rarityScore >= 60) rarity = 'epic'
        else if (rarityScore >= 35) rarity = 'rare'

        // Create dream
        const dreamInsert = {
            seller_id: user.id,
            title,
            description,
            voice_url,
            category,
            emotion_tags: emotion_tags || [],
            price,
            is_premium: is_premium || false,
            allows_remix: allows_remix ?? true,
            allows_commercial: false,
            rarity,
            rarity_score: rarityScore,
            status: 'processing',
            view_count: 0,
            like_count: 0,
            is_4k: is_premium,
            moderation_status: 'safe',
        }

        const { data, error } = await supabase
            .from('dreams')
            .insert(dreamInsert as never)
            .select()
            .single()

        if (error) {
            throw error
        }

        // TODO: Trigger AI generation pipeline
        // This would queue the dream for ComfyUI processing

        return NextResponse.json({
            success: true,
            data,
            message: 'Dream submitted successfully. AI generation will begin shortly.',
        })
    } catch (error) {
        console.error('Error creating dream:', error)
        return NextResponse.json(
            { error: 'Failed to create dream' },
            { status: 500 }
        )
    }
}
