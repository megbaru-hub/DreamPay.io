import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createServerSupabaseClient } from '@/lib/supabase'
import { COMMISSION_RATES } from '@/types'

export const dynamic = 'force-dynamic'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2023-10-16',
})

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
        const { dream_id } = body

        if (!dream_id) {
            return NextResponse.json(
                { error: 'Dream ID is required' },
                { status: 400 }
            )
        }

        // Fetch dream details
        const { data: dreamData, error: dreamError } = await supabase
            .from('dreams')
            .select('*, seller:users(id, username)')
            .eq('id', dream_id)
            .eq('status', 'live')
            .single()

        if (dreamError || !dreamData) {
            return NextResponse.json(
                { error: 'Dream not found or not available' },
                { status: 404 }
            )
        }

        // Type assertion for dream data
        const dream = dreamData as {
            id: string
            seller_id: string
            title: string
            price: number
            thumbnail_url: string | null
            seller: { id: string; username: string } | null
        }

        // Check if already purchased
        const { data: existingPurchase } = await supabase
            .from('purchases')
            .select('id')
            .eq('dream_id', dream_id)
            .eq('buyer_id', user.id)
            .single()

        if (existingPurchase) {
            return NextResponse.json(
                { error: 'You already own this dream' },
                { status: 400 }
            )
        }

        // Calculate amounts
        const amount = dream.price
        const platformFee = amount * COMMISSION_RATES.PLATFORM_COMMISSION
        const sellerEarning = amount - platformFee

        // Create Stripe checkout session
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            mode: 'payment',
            customer_email: user.email || undefined,
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: dream.title,
                            description: `Dream experience by ${dream.seller?.username || 'Unknown'}`,
                            images: dream.thumbnail_url ? [dream.thumbnail_url] : [],
                        },
                        unit_amount: Math.round(amount * 100), // Stripe uses cents
                    },
                    quantity: 1,
                },
            ],
            metadata: {
                dream_id: dream.id,
                buyer_id: user.id,
                seller_id: dream.seller_id,
                amount: amount.toString(),
                platform_fee: platformFee.toString(),
                seller_earning: sellerEarning.toString(),
            },
            success_url: `${process.env.NEXT_PUBLIC_APP_URL}/purchase/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/dream/${dream_id}`,
        })

        return NextResponse.json({
            success: true,
            checkout_url: session.url,
            session_id: session.id,
        })
    } catch (error) {
        console.error('Error creating checkout session:', error)
        return NextResponse.json(
            { error: 'Failed to create checkout session' },
            { status: 500 }
        )
    }
}
