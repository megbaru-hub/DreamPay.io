'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
    Download,
    Play,
    Box,
    Eye,
    Calendar,
    Search,
    Filter,
    Sparkles
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { formatCurrency, formatRelativeDate } from '@/lib/utils'

// Mock data
const mockPurchases = [
    {
        id: '1',
        dream: {
            id: 'd1',
            title: 'Dancing Aurora Borealis',
            thumbnailEmoji: '🌌',
            seller: 'NorthernDreamer',
            rarity: 'legendary',
        },
        amount: 52,
        has_4k_access: true,
        has_remix_access: false,
        purchased_at: '2026-01-18T10:00:00Z',
    },
    {
        id: '2',
        dream: {
            id: 'd2',
            title: 'Underwater City of Gold',
            thumbnailEmoji: '🏛️',
            seller: 'DeepDiver',
            rarity: 'rare',
        },
        amount: 38,
        has_4k_access: false,
        has_remix_access: true,
        purchased_at: '2026-01-15T14:30:00Z',
    },
    {
        id: '3',
        dream: {
            id: 'd3',
            title: 'The Infinite Library',
            thumbnailEmoji: '📚',
            seller: 'LucidMaster',
            rarity: 'epic',
        },
        amount: 35,
        has_4k_access: true,
        has_remix_access: true,
        purchased_at: '2026-01-10T09:00:00Z',
    },
]

export default function PurchasesPage() {
    const { user } = useAuth()
    const [purchases] = useState(mockPurchases)
    const [searchQuery, setSearchQuery] = useState('')

    const filteredPurchases = purchases.filter(p =>
        p.dream.title.toLowerCase().includes(searchQuery.toLowerCase())
    )

    const totalSpent = purchases.reduce((sum, p) => sum + p.amount, 0)

    return (
        <div className="min-h-screen pt-24 pb-12">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <h1 className="text-3xl font-display font-bold text-white mb-2">
                        My Purchases
                    </h1>
                    <p className="text-gray-400">
                        Access your purchased dream experiences
                    </p>
                </motion.div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="glass-card p-6"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-dream-primary/20 flex items-center justify-center">
                                <Box className="w-6 h-6 text-dream-glow" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-white">{purchases.length}</p>
                                <p className="text-sm text-gray-400">Dreams Owned</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="glass-card p-6"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-dream-accent/20 flex items-center justify-center">
                                <Sparkles className="w-6 h-6 text-dream-accent" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-white">{formatCurrency(totalSpent)}</p>
                                <p className="text-sm text-gray-400">Total Spent</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Search */}
                <div className="relative mb-6">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search your purchases..."
                        className="input-dream pl-12"
                    />
                </div>

                {/* Purchases List */}
                {filteredPurchases.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredPurchases.map((purchase, index) => (
                            <motion.div
                                key={purchase.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="dream-card overflow-hidden"
                            >
                                {/* Thumbnail */}
                                <div className="h-40 bg-gradient-to-br from-dream-cosmic to-dream-nebula flex items-center justify-center">
                                    <span className="text-6xl">{purchase.dream.thumbnailEmoji}</span>
                                </div>

                                {/* Content */}
                                <div className="p-5">
                                    <div className="flex items-start justify-between gap-2 mb-3">
                                        <div>
                                            <h3 className="font-semibold text-white mb-1">
                                                {purchase.dream.title}
                                            </h3>
                                            <p className="text-sm text-gray-400">by {purchase.dream.seller}</p>
                                        </div>
                                        <span className={`rarity-${purchase.dream.rarity} text-xs`}>
                                            {purchase.dream.rarity}
                                        </span>
                                    </div>

                                    {/* Access Badges */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {purchase.has_4k_access && (
                                            <span className="px-2 py-0.5 rounded-full bg-dream-aurora/20 text-dream-aurora text-xs font-medium">
                                                4K Access
                                            </span>
                                        )}
                                        {purchase.has_remix_access && (
                                            <span className="px-2 py-0.5 rounded-full bg-dream-accent/20 text-dream-accent text-xs font-medium">
                                                Remix Access
                                            </span>
                                        )}
                                    </div>

                                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                                        <Calendar className="w-3 h-3" />
                                        Purchased {formatRelativeDate(purchase.purchased_at)}
                                    </div>

                                    {/* Actions */}
                                    <div className="flex gap-2">
                                        <Link
                                            href={`/dream/${purchase.dream.id}`}
                                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-dream-primary text-white text-sm font-medium hover:bg-dream-primary/80 transition-colors"
                                        >
                                            <Play className="w-4 h-4" />
                                            Watch
                                        </Link>
                                        <Link
                                            href={`/dream/${purchase.dream.id}?vr=true`}
                                            className="flex-1 vr-button !py-2 justify-center text-sm"
                                        >
                                            <Box className="w-4 h-4" />
                                            Enter VR
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                    >
                        <Box className="w-16 h-16 text-dream-primary/40 mx-auto mb-6" />
                        <h3 className="text-xl font-semibold text-white mb-2">No purchases yet</h3>
                        <p className="text-gray-400 mb-6">
                            Explore the marketplace and find your first dream
                        </p>
                        <Link href="/explore" className="btn-dream inline-flex items-center gap-2">
                            <Eye className="w-5 h-5" />
                            Explore Dreams
                        </Link>
                    </motion.div>
                )}
            </div>
        </div>
    )
}
