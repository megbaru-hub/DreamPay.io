'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
    Plus,
    Eye,
    DollarSign,
    Clock,
    CheckCircle,
    AlertCircle,
    XCircle,
    MoreVertical,
    Edit,
    Trash2,
    TrendingUp,
    Filter,
    Search
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { formatCurrency, formatRelativeDate, cn } from '@/lib/utils'
import type { DreamStatus } from '@/types'

// Mock data
const mockDreams = [
    {
        id: '1',
        title: 'Flying Over Crystal Mountains',
        thumbnailEmoji: '🏔️',
        price: 45,
        status: 'live' as DreamStatus,
        rarity: 'legendary',
        view_count: 12400,
        sales: 24,
        earnings: 950.40,
        created_at: '2026-01-15T10:00:00Z',
    },
    {
        id: '2',
        title: 'Ocean of Floating Lanterns',
        thumbnailEmoji: '🏮',
        price: 28,
        status: 'live' as DreamStatus,
        rarity: 'epic',
        view_count: 8200,
        sales: 18,
        earnings: 443.52,
        created_at: '2026-01-14T15:30:00Z',
    },
    {
        id: '3',
        title: 'The Infinite Library',
        thumbnailEmoji: '📚',
        price: 35,
        status: 'processing' as DreamStatus,
        rarity: 'epic',
        view_count: 0,
        sales: 0,
        earnings: 0,
        created_at: '2026-01-13T09:00:00Z',
    },
    {
        id: '4',
        title: 'Dancing Aurora Borealis',
        thumbnailEmoji: '🌌',
        price: 52,
        status: 'live' as DreamStatus,
        rarity: 'legendary',
        view_count: 15300,
        sales: 32,
        earnings: 1462.72,
        created_at: '2026-01-12T20:00:00Z',
    },
    {
        id: '5',
        title: 'Nightmare in the Dark',
        thumbnailEmoji: '🌑',
        price: 20,
        status: 'flagged' as DreamStatus,
        rarity: 'rare',
        view_count: 450,
        sales: 2,
        earnings: 35.20,
        created_at: '2026-01-10T11:00:00Z',
    },
]

const statusConfig = {
    live: { icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-500/20' },
    processing: { icon: Clock, color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
    flagged: { icon: AlertCircle, color: 'text-orange-400', bg: 'bg-orange-500/20' },
    rejected: { icon: XCircle, color: 'text-red-400', bg: 'bg-red-500/20' },
    draft: { icon: Edit, color: 'text-gray-400', bg: 'bg-gray-500/20' },
    sold: { icon: DollarSign, color: 'text-blue-400', bg: 'bg-blue-500/20' },
}

export default function MyDreamsPage() {
    const { user } = useAuth()
    const [dreams] = useState(mockDreams)
    const [selectedStatus, setSelectedStatus] = useState<DreamStatus | 'all'>('all')
    const [searchQuery, setSearchQuery] = useState('')
    const [openMenuId, setOpenMenuId] = useState<string | null>(null)

    const filteredDreams = dreams.filter(dream => {
        if (selectedStatus !== 'all' && dream.status !== selectedStatus) return false
        if (searchQuery && !dream.title.toLowerCase().includes(searchQuery.toLowerCase())) return false
        return true
    })

    const stats = {
        totalDreams: dreams.length,
        liveDreams: dreams.filter(d => d.status === 'live').length,
        totalViews: dreams.reduce((sum, d) => sum + d.view_count, 0),
        totalEarnings: dreams.reduce((sum, d) => sum + d.earnings, 0),
    }

    return (
        <div className="min-h-screen pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <h1 className="text-3xl font-display font-bold text-white mb-2">
                            My Dreams
                        </h1>
                        <p className="text-gray-400">
                            Manage and track your dream listings
                        </p>
                    </motion.div>

                    <Link href="/sell" className="btn-dream flex items-center gap-2 w-fit">
                        <Plus className="w-5 h-5" />
                        Sell New Dream
                    </Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: 'Total Dreams', value: stats.totalDreams, icon: Plus },
                        { label: 'Live', value: stats.liveDreams, icon: CheckCircle },
                        { label: 'Total Views', value: stats.totalViews.toLocaleString(), icon: Eye },
                        { label: 'Total Earnings', value: formatCurrency(stats.totalEarnings), icon: DollarSign },
                    ].map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card p-4"
                        >
                            <div className="flex items-center gap-3">
                                <stat.icon className="w-5 h-5 text-dream-glow" />
                                <div>
                                    <p className="text-lg font-bold text-white">{stat.value}</p>
                                    <p className="text-xs text-gray-400">{stat.label}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Filters */}
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search your dreams..."
                            className="input-dream pl-12"
                        />
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-2">
                        {(['all', 'live', 'processing', 'flagged'] as const).map(status => (
                            <button
                                key={status}
                                onClick={() => setSelectedStatus(status)}
                                className={cn(
                                    'px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all',
                                    selectedStatus === status
                                        ? 'bg-dream-primary text-white'
                                        : 'bg-dream-cosmic text-gray-300 hover:text-white'
                                )}
                            >
                                {status === 'all' ? 'All Dreams' : status.charAt(0).toUpperCase() + status.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Dreams List */}
                {filteredDreams.length > 0 ? (
                    <div className="space-y-4">
                        {filteredDreams.map((dream, index) => {
                            const StatusIcon = statusConfig[dream.status].icon

                            return (
                                <motion.div
                                    key={dream.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="glass-card p-4 md:p-6"
                                >
                                    <div className="flex flex-col md:flex-row gap-4 md:items-center">
                                        {/* Thumbnail */}
                                        <Link href={`/dream/${dream.id}`}>
                                            <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-dream-cosmic to-dream-nebula flex items-center justify-center flex-shrink-0">
                                                <span className="text-4xl">{dream.thumbnailEmoji}</span>
                                            </div>
                                        </Link>

                                        {/* Info */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-start justify-between gap-4">
                                                <div>
                                                    <Link href={`/dream/${dream.id}`}>
                                                        <h3 className="font-semibold text-white hover:text-dream-glow transition-colors">
                                                            {dream.title}
                                                        </h3>
                                                    </Link>
                                                    <div className="flex flex-wrap items-center gap-3 mt-2">
                                                        <span className={cn(
                                                            'flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium',
                                                            statusConfig[dream.status].bg,
                                                            statusConfig[dream.status].color
                                                        )}>
                                                            <StatusIcon className="w-3 h-3" />
                                                            {dream.status}
                                                        </span>
                                                        <span className={`rarity-${dream.rarity} text-xs`}>
                                                            {dream.rarity}
                                                        </span>
                                                        <span className="text-xs text-gray-500">
                                                            {formatRelativeDate(dream.created_at)}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Actions Menu */}
                                                <div className="relative">
                                                    <button
                                                        onClick={() => setOpenMenuId(openMenuId === dream.id ? null : dream.id)}
                                                        className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                                                    >
                                                        <MoreVertical className="w-5 h-5 text-gray-400" />
                                                    </button>

                                                    {openMenuId === dream.id && (
                                                        <div className="absolute right-0 top-full mt-1 w-40 py-2 rounded-xl glass-dark border border-dream-primary/20 shadow-lg z-10">
                                                            <Link
                                                                href={`/dream/${dream.id}`}
                                                                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5"
                                                            >
                                                                <Eye className="w-4 h-4" />
                                                                View
                                                            </Link>
                                                            <button className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5">
                                                                <Edit className="w-4 h-4" />
                                                                Edit
                                                            </button>
                                                            <button className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-400 hover:bg-red-500/10">
                                                                <Trash2 className="w-4 h-4" />
                                                                Delete
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Stats */}
                                        <div className="flex gap-6 md:gap-8 text-center md:text-right">
                                            <div>
                                                <p className="text-lg font-bold text-white">{dream.view_count.toLocaleString()}</p>
                                                <p className="text-xs text-gray-500">Views</p>
                                            </div>
                                            <div>
                                                <p className="text-lg font-bold text-white">{dream.sales}</p>
                                                <p className="text-xs text-gray-500">Sales</p>
                                            </div>
                                            <div>
                                                <p className="text-lg font-bold gradient-text">{formatCurrency(dream.earnings)}</p>
                                                <p className="text-xs text-gray-500">Earned</p>
                                            </div>
                                            <div>
                                                <p className="text-lg font-bold text-white">{formatCurrency(dream.price)}</p>
                                                <p className="text-xs text-gray-500">Price</p>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                    >
                        <Plus className="w-16 h-16 text-dream-primary/40 mx-auto mb-6" />
                        <h3 className="text-xl font-semibold text-white mb-2">No dreams yet</h3>
                        <p className="text-gray-400 mb-6">
                            Start selling your first dream today
                        </p>
                        <Link href="/sell" className="btn-dream inline-flex items-center gap-2">
                            <Plus className="w-5 h-5" />
                            Sell Your First Dream
                        </Link>
                    </motion.div>
                )}
            </div>
        </div>
    )
}
