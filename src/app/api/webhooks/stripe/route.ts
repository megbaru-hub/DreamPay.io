import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import Stripe from 'stripe'
import { createServerSupabaseClient } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2023-10-16',
})

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

export async function POST(request: Request) {
    try {
        const body = await request.text()
        const headersList = headers()
        const signature = headersList.get('stripe-signature')!

        let event: Stripe.Event

        try {
            event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
        } catch (err) {
            console.error('Webhook signature verification failed:', err)
            return NextResponse.json(
                { error: 'Webhook signature verification failed' },
                { status: 400 }
            )
        }

        const supabase = createServerSupabaseClient()

        switch (event.type) {
            case 'checkout.session.completed': {
                const session = event.data.object as Stripe.Checkout.Session

                const {
                    dream_id,
                    buyer_id,
                    seller_id,
                    amount,
                    platform_fee,
                    seller_earning,
                } = session.metadata || {}

                if (!dream_id || !buyer_id || !seller_id) {
                    console.error('Missing metadata in checkout session')
                    break
                }

                // Create sale record
                const { data: sale, error: saleError } = await supabase
                    .from('sales')
                    .insert({
                        dream_id,
                        buyer_id,
                        seller_id,
                        amount: parseFloat(amount!),
                        platform_fee: parseFloat(platform_fee!),
                        seller_earning: parseFloat(seller_earning!),
                        payment_method: 'stripe',
                        payment_id: session.payment_intent as string,
                        status: 'completed',
                    } as never)
                    .select()
                    .single()

                if (saleError || !sale) {
                    console.error('Error creating sale:', saleError)
                    break
                }

                const saleData = sale as { id: string }

                // Create purchase record
                const { error: purchaseError } = await supabase
                    .from('purchases')
                    .insert({
                        dream_id,
                        buyer_id,
                        sale_id: saleData.id,
                        has_4k_access: false, // Can be upgraded later
                        has_remix_access: false,
                        has_commercial_license: false,
                    } as never)

                if (purchaseError) {
                    console.error('Error creating purchase:', purchaseError)
                }

                // Update seller balance
                const { error: balanceError } = await supabase.rpc('increment_balance', {
                    user_id: seller_id,
                    amount: parseFloat(seller_earning!),
                } as any)

                if (balanceError) {
                    console.error('Error updating seller balance:', balanceError)
                }

                // Update buyer's total spent
                await supabase.rpc('increment_total_spent', {
                    user_id: buyer_id,
                    amount: parseFloat(amount!),
                } as any)

                // Update seller's total earned
                await supabase.rpc('increment_total_earned', {
                    user_id: seller_id,
                    amount: parseFloat(seller_earning!),
                } as any)

                console.log(`Sale completed: Dream ${dream_id} sold to ${buyer_id}`)
                break
            }

            case 'payment_intent.payment_failed': {
                const paymentIntent = event.data.object as Stripe.PaymentIntent
                console.error('Payment failed:', paymentIntent.id, paymentIntent.last_payment_error?.message)
                break
            }

            case 'charge.refunded': {
                const charge = event.data.object as Stripe.Charge

                // Find the sale and mark as refunded
                const { data: sale, error: findError } = await supabase
                    .from('sales')
                    .select('*')
                    .eq('payment_id', charge.payment_intent as string)
                    .single()

                if (sale && !findError) {
                    const saleRecord = sale as { id: string; seller_id: string; seller_earning: number }
                    // Update sale status
                    await supabase
                        .from('sales')
                        .update({ status: 'refunded' } as never)
                        .eq('id', saleRecord.id)

                    // Deduct from seller balance
                    await supabase.rpc('decrement_balance', {
                        user_id: saleRecord.seller_id,
                        amount: saleRecord.seller_earning,
                    } as any)

                    // Remove purchase access
                    await supabase
                        .from('purchases')
                        .delete()
                        .eq('sale_id', saleRecord.id)

                    console.log(`Refund processed for sale ${saleRecord.id}`)
                }
                break
            }
        }

        return NextResponse.json({ received: true })
    } catch (error) {
        console.error('Webhook error:', error)
        return NextResponse.json(
            { error: 'Webhook handler failed' },
            { status: 500 }
        )
    }
}
