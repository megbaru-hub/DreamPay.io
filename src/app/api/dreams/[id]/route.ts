import { NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

interface DreamData {
    id: string
    seller_id: string
    view_count: number
    [key: string]: unknown
}

export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const supabase = createServerSupabaseClient()

        const { data: rawData, error } = await supabase
            .from('dreams')
            .select('*, seller:users(id, username, avatar_url)')
            .eq('id', params.id)
            .single()

        if (error || !rawData) {
            return NextResponse.json(
                { error: 'Dream not found' },
                { status: 404 }
            )
        }

        const data = rawData as DreamData

        // Increment view count
        await supabase
            .from('dreams')
            .update({ view_count: (data.view_count || 0) + 1 } as never)
            .eq('id', params.id)

        return NextResponse.json(data)
    } catch (error) {
        console.error('Error fetching dream:', error)
        return NextResponse.json(
            { error: 'Failed to fetch dream' },
            { status: 500 }
        )
    }
}

export async function PATCH(
    request: Request,
    { params }: { params: { id: string } }
) {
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

        // Check ownership
        const { data: dream, error: fetchError } = await supabase
            .from('dreams')
            .select('seller_id')
            .eq('id', params.id)
            .single()

        if (fetchError || !dream) {
            return NextResponse.json(
                { error: 'Dream not found' },
                { status: 404 }
            )
        }

        const dreamData = dream as DreamData
        if (dreamData.seller_id !== user.id) {
            return NextResponse.json(
                { error: 'Not authorized to update this dream' },
                { status: 403 }
            )
        }

        const body = await request.json()

        // Only allow updating certain fields
        const allowedFields = ['title', 'description', 'price', 'allows_remix']
        const updates: Record<string, unknown> = {}

        for (const field of allowedFields) {
            if (body[field] !== undefined) {
                updates[field] = body[field]
            }
        }

        if (Object.keys(updates).length === 0) {
            return NextResponse.json(
                { error: 'No valid fields to update' },
                { status: 400 }
            )
        }

        updates.updated_at = new Date().toISOString()

        const { data, error } = await supabase
            .from('dreams')
            .update(updates as never)
            .eq('id', params.id)
            .select()
            .single()

        if (error) {
            throw error
        }

        return NextResponse.json({
            success: true,
            data,
        })
    } catch (error) {
        console.error('Error updating dream:', error)
        return NextResponse.json(
            { error: 'Failed to update dream' },
            { status: 500 }
        )
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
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

        // Check ownership or admin
        const { data: userProfile } = await supabase
            .from('users')
            .select('is_admin')
            .eq('id', user.id)
            .single()

        const { data: dream, error: fetchError } = await supabase
            .from('dreams')
            .select('seller_id')
            .eq('id', params.id)
            .single()

        if (fetchError || !dream) {
            return NextResponse.json(
                { error: 'Dream not found' },
                { status: 404 }
            )
        }

        const dreamData = dream as DreamData
        const isOwner = dreamData.seller_id === user.id
        const isAdmin = (userProfile as { is_admin: boolean } | null)?.is_admin === true

        if (!isOwner && !isAdmin) {
            return NextResponse.json(
                { error: 'Not authorized to delete this dream' },
                { status: 403 }
            )
        }

        const { error } = await supabase
            .from('dreams')
            .delete()
            .eq('id', params.id)

        if (error) {
            throw error
        }

        return NextResponse.json({
            success: true,
            message: 'Dream deleted successfully',
        })
    } catch (error) {
        console.error('Error deleting dream:', error)
        return NextResponse.json(
            { error: 'Failed to delete dream' },
            { status: 500 }
        )
    }
}
