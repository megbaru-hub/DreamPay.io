'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
    DollarSign,
    Check,
    Sparkles,
    Video,
    Box,
    Users,
    Palette,
    Building,
    Calculator,
    ArrowRight
} from 'lucide-react'
import { formatCurrency, calculateSellerEarning } from '@/lib/utils'
import { COMMISSION_RATES } from '@/types'

const pricingTiers = [
    {
        name: 'Standard',
        description: 'Perfect for your first dreams',
        features: [
            'HD video generation',
            'Browser VR experience',
            'Standard processing queue',
            'Basic analytics',
            '88% seller earnings',
        ],
        included: true,
    },
    {
        name: 'Premium 4K',
        description: 'For the most vivid dreams',
        price: 10,
        features: [
            'Everything in Standard',
            '4K Ultra HD video',
            'Priority processing',
            'Enhanced AI quality',
            'Advanced analytics',
        ],
        highlight: true,
    },
    {
        name: 'Multi-User',
        description: 'Share dreams live',
        price: 5,
        priceLabel: 'per session',
        features: [
            'Live VR sessions',
            'Up to 10 participants',
            'Voice chat enabled',
            'Session recording',
            '50/50 revenue split',
        ],
    },
    {
        name: 'Remix Tool',
        description: 'Let buyers customize',
        price: 15,
        features: [
            'Buyer can edit scene',
            'Color adjustments',
            'Object manipulation',
            'Custom export',
            'Full ownership retained',
        ],
    },
]

const feeBreakdown = [
    {
        name: 'Platform Commission',
        value: '12%',
        description: 'Platform takes 12% of each sale',
    },
    {
        name: 'Minting Fee',
        value: '$3',
        description: 'One-time fee when dream goes live',
    },
    {
        name: 'Minimum Price',
        value: '$5',
        description: 'Set any price above $5',
    },
    {
        name: 'Minimum Payout',
        value: '$20',
        description: 'Weekly payouts above $20',
    },
]

export default function PricingPage() {
    const [calculatorPrice, setCalculatorPrice] = useState(25)
    const calculatorEarning = calculateSellerEarning(calculatorPrice)
    const calculatorFee = calculatorPrice - calculatorEarning

    return (
        <div className="min-h-screen pt-24 pb-12">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
                        <span className="text-white">Simple, </span>
                        <span className="gradient-text">Transparent</span>
                        <span className="text-white"> Pricing</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Keep 88% of every sale. No hidden fees, no subscriptions.
                    </p>
                </motion.div>

                {/* Earnings Calculator */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-16"
                >
                    <div className="glass-card p-8 max-w-2xl mx-auto">
                        <div className="flex items-center gap-3 mb-6">
                            <Calculator className="w-6 h-6 text-dream-aurora" />
                            <h2 className="text-xl font-semibold text-white">Earnings Calculator</h2>
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm text-gray-400 mb-2">
                                Dream Price: {formatCurrency(calculatorPrice)}
                            </label>
                            <input
                                type="range"
                                min={5}
                                max={200}
                                value={calculatorPrice}
                                onChange={(e) => setCalculatorPrice(Number(e.target.value))}
                                className="w-full h-2 rounded-full bg-dream-cosmic appearance-none cursor-pointer"
                                style={{
                                    background: `linear-gradient(to right, #7C3AED ${((calculatorPrice - 5) / 195) * 100}%, #312E81 ${((calculatorPrice - 5) / 195) * 100}%)`,
                                }}
                            />
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>$5</span>
                                <span>$200</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                            <div className="p-4 rounded-xl bg-dream-cosmic text-center">
                                <p className="text-sm text-gray-400 mb-1">Sale Price</p>
                                <p className="text-xl font-bold text-white">{formatCurrency(calculatorPrice)}</p>
                            </div>
                            <div className="p-4 rounded-xl bg-dream-cosmic text-center">
                                <p className="text-sm text-gray-400 mb-1">Platform Fee</p>
                                <p className="text-xl font-bold text-red-400">-{formatCurrency(calculatorFee)}</p>
                            </div>
                            <div className="p-4 rounded-xl bg-gradient-to-br from-dream-primary/20 to-dream-accent/10 border border-dream-primary/30 text-center">
                                <p className="text-sm text-dream-glow mb-1">You Earn</p>
                                <p className="text-2xl font-bold gradient-text">{formatCurrency(calculatorEarning)}</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Fee Breakdown */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mb-16"
                >
                    <h2 className="text-2xl font-display font-bold text-center text-white mb-8">
                        Fee Breakdown
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {feeBreakdown.map((fee, index) => (
                            <div key={index} className="glass-card p-6 text-center">
                                <p className="text-3xl font-bold gradient-text mb-2">{fee.value}</p>
                                <p className="font-semibold text-white mb-1">{fee.name}</p>
                                <p className="text-xs text-gray-400">{fee.description}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Premium Features */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mb-16"
                >
                    <h2 className="text-2xl font-display font-bold text-center text-white mb-8">
                        Premium Add-Ons
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {pricingTiers.map((tier, index) => (
                            <div
                                key={index}
                                className={`glass-card p-6 ${tier.highlight
                                        ? 'border-2 border-dream-primary shadow-dream'
                                        : ''
                                    }`}
                            >
                                {tier.highlight && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-dream-primary to-dream-accent text-xs font-semibold text-white">
                                        Popular
                                    </div>
                                )}

                                <h3 className="text-lg font-semibold text-white mb-1">{tier.name}</h3>
                                <p className="text-sm text-gray-400 mb-4">{tier.description}</p>

                                {tier.price ? (
                                    <div className="mb-4">
                                        <span className="text-3xl font-bold gradient-text">
                                            ${tier.price}
                                        </span>
                                        {tier.priceLabel && (
                                            <span className="text-sm text-gray-400 ml-1">{tier.priceLabel}</span>
                                        )}
                                    </div>
                                ) : (
                                    <div className="mb-4">
                                        <span className="text-lg font-semibold text-green-400">Included</span>
                                    </div>
                                )}

                                <ul className="space-y-2">
                                    {tier.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                                            <Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Commercial Licensing */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="mb-16"
                >
                    <div className="glass-card p-8">
                        <div className="flex flex-col md:flex-row gap-8 items-center">
                            <div className="flex-shrink-0">
                                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-dream-sunset/20 to-orange-500/10 flex items-center justify-center">
                                    <Building className="w-12 h-12 text-dream-sunset" />
                                </div>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-2xl font-semibold text-white mb-2">
                                    Commercial Licensing
                                </h3>
                                <p className="text-gray-400 mb-4">
                                    Want to use a dream in movies, games, or commercial projects?
                                    Contact us for commercial licensing. Platform takes 20% commission on commercial deals.
                                </p>
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center gap-2 text-dream-aurora hover:text-dream-glow transition-colors"
                                >
                                    Contact for licensing
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-center"
                >
                    <div className="inline-block p-12 rounded-3xl bg-gradient-to-br from-dream-primary/20 to-dream-accent/10 border border-dream-primary/30">
                        <h2 className="text-3xl font-display font-bold text-white mb-4">
                            Start Earning Today
                        </h2>
                        <p className="text-gray-400 mb-8 max-w-md">
                            No upfront costs. Only pay when you list a dream.
                        </p>
                        <Link href="/sell" className="btn-dream inline-flex items-center gap-2">
                            <Sparkles className="w-5 h-5" />
                            <span>Sell Your First Dream</span>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
