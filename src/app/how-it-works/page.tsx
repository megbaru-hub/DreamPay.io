'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
    Headphones,
    Video,
    Box,
    Sparkles,
    DollarSign,
    Wallet,
    Shield,
    ArrowRight,
    Check
} from 'lucide-react'

const steps = [
    {
        icon: Headphones,
        title: 'Describe Your Dream',
        description: 'Write a detailed description of your dream or use voice recording. The more vivid the details, the better the AI can recreate your experience.',
        details: [
            'Minimum 100 characters',
            'Include colors, sounds, emotions',
            'Voice recording supported',
            'Multiple languages accepted',
        ],
    },
    {
        icon: Sparkles,
        title: 'AI Magic Happens',
        description: 'Our advanced AI pipeline transforms your dream into stunning visual content using state-of-the-art generative models.',
        details: [
            'ComfyUI generates video',
            'Up to 4K resolution',
            '3D scene creation',
            'Automatic quality enhancement',
        ],
    },
    {
        icon: Box,
        title: 'Browse VR Ready',
        description: 'Your dream becomes an interactive 3D world that buyers can explore in their browser. No VR headset required!',
        details: [
            'WebXR compatible',
            'WASD navigation',
            'Works on any browser',
            'Mobile VR supported',
        ],
    },
    {
        icon: DollarSign,
        title: 'Set Your Price',
        description: 'Our rarity algorithm suggests a fair price based on your dream\'s uniqueness. You keep 88% of every sale.',
        details: [
            '$5 minimum price',
            'Rarity-based suggestions',
            'Premium features available',
            'Volume discounts',
        ],
    },
    {
        icon: Wallet,
        title: 'Get Paid',
        description: 'Receive your earnings via Telebirr, Stripe, or Solana. Weekly payouts with a $20 minimum.',
        details: [
            'Weekly automatic payouts',
            'Telebirr for Ethiopia',
            'Global Stripe/Solana',
            '$20 minimum payout',
        ],
    },
]

const faqs = [
    {
        question: 'How long does AI generation take?',
        answer: 'Typically 5-15 minutes depending on queue length and whether you chose premium 4K rendering.',
    },
    {
        question: 'Who owns the dream content?',
        answer: 'You retain intellectual property rights. Buyers receive a non-commercial license to view and remix for personal use.',
    },
    {
        question: 'Can I sell the same dream description twice?',
        answer: 'Each dream generates unique AI content, so you can submit similar descriptions but each will be different.',
    },
    {
        question: 'What happens if my dream is flagged?',
        answer: 'Flagged content goes through manual review. You\'ll be notified and can appeal within 7 days.',
    },
    {
        question: 'Is there a limit to how many dreams I can sell?',
        answer: 'No limit! Sell as many dreams as you want. Each dream costs $3 minting fee to list.',
    },
    {
        question: 'Can buyers download the video?',
        answer: 'Yes, buyers can download the video and access the VR experience indefinitely.',
    },
]

export default function HowItWorksPage() {
    return (
        <div className="min-h-screen pt-24 pb-12">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Hero */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-20"
                >
                    <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
                        <span className="text-white">How </span>
                        <span className="gradient-text">DreamPay</span>
                        <span className="text-white"> Works</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        From dream to marketplace in minutes. Here&apos;s your complete guide to selling dreams.
                    </p>
                </motion.div>

                {/* Steps */}
                <div className="space-y-24 mb-24">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className={`flex flex-col lg:flex-row gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                                }`}
                        >
                            {/* Visual */}
                            <div className="flex-1">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-gradient-to-br from-dream-primary/20 to-dream-accent/10 rounded-3xl blur-2xl" />
                                    <div className="relative glass-card p-12 flex items-center justify-center aspect-square max-w-md mx-auto">
                                        <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-gradient-to-br from-dream-primary to-dream-accent flex items-center justify-center text-xl font-bold">
                                            {index + 1}
                                        </div>
                                        <step.icon className="w-32 h-32 text-dream-glow" strokeWidth={1} />
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="flex-1">
                                <h2 className="text-3xl font-display font-bold text-white mb-4">
                                    {step.title}
                                </h2>
                                <p className="text-lg text-gray-400 mb-6">
                                    {step.description}
                                </p>
                                <ul className="space-y-3">
                                    {step.details.map((detail, i) => (
                                        <li key={i} className="flex items-center gap-3 text-gray-300">
                                            <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                                            {detail}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Platform Benefits */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-24"
                >
                    <h2 className="text-3xl font-display font-bold text-center text-white mb-12">
                        Why Sell on DreamPay?
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            {
                                title: '88% Earnings',
                                description: 'Keep the majority of every sale. Only 12% platform commission.',
                                icon: DollarSign,
                            },
                            {
                                title: 'Global Reach',
                                description: 'Sell to dreamers worldwide. Multi-language and currency support.',
                                icon: Box,
                            },
                            {
                                title: 'Secure Payments',
                                description: 'Stripe, Solana, and Telebirr. Your earnings are always safe.',
                                icon: Shield,
                            },
                        ].map((benefit, index) => (
                            <div key={index} className="glass-card p-8 text-center">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-dream-primary/20 to-dream-accent/10 flex items-center justify-center mx-auto mb-6">
                                    <benefit.icon className="w-8 h-8 text-dream-glow" />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-2">{benefit.title}</h3>
                                <p className="text-gray-400">{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* FAQs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-24"
                >
                    <h2 className="text-3xl font-display font-bold text-center text-white mb-12">
                        Frequently Asked Questions
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        {faqs.map((faq, index) => (
                            <div key={index} className="glass-card p-6">
                                <h3 className="font-semibold text-white mb-2">{faq.question}</h3>
                                <p className="text-sm text-gray-400">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <div className="inline-block p-12 rounded-3xl bg-gradient-to-br from-dream-primary/20 to-dream-accent/10 border border-dream-primary/30">
                        <h2 className="text-3xl font-display font-bold text-white mb-4">
                            Ready to Start Selling?
                        </h2>
                        <p className="text-gray-400 mb-8 max-w-md mx-auto">
                            Join thousands of dream sellers and turn your subconscious creativity into income.
                        </p>
                        <Link href="/sell" className="btn-dream inline-flex items-center gap-2">
                            <span>Sell Your First Dream</span>
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
