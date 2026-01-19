'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
    TrendingUp,
    DollarSign,
    Eye,
    ShoppingBag,
    Plus,
    ArrowUpRight,
    ArrowDownRight,
    Clock,
    CheckCircle,
    AlertCircle,
    Wallet,
    CreditCard,
    Sparkles,
    ChevronRight,
    Download
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { formatCurrency, formatRelativeDate } from '@/lib/utils'

// Mock data
const mockStats = {
    totalEarnings: 2450.00,
    pendingBalance: 340.00,
    totalSales: 56,
    totalViews: 24500,
    earningsChange: 23.5,
    salesChange: 12.3,
}

const mockRecentSales = [
    {
        id: '1',
        dream: { title: 'Flying Over Crystal Mountains', thumbnailEmoji: '🏔️' },
        buyer: 'Anonymous',
        amount: 45,
        earning: 39.60,
        date: '2026-01-19T15:30:00Z',
    },
    {
        id: '2',
        dream: { title: 'Ocean of Floating Lanterns', thumbnailEmoji: '🏮' },
        buyer: 'Anonymous',
        amount: 28,
        earning: 24.64,
        date: '2026-01-18T10:00:00Z',
    },
    {
        id: '3',
        dream: { title: 'Dancing Aurora Borealis', thumbnailEmoji: '🌌' },
        buyer: 'Anonymous',
        amount: 52,
        earning: 45.76,
        date: '2026-01-17T20:15:00Z',
    },
]

const mockDreams = [
    {
        id: '1',
        title: 'Flying Over Crystal Mountains',
        thumbnailEmoji: '🏔️',
        price: 45,
        status: 'live',
        views: 12400,
        sales: 24,
        rarity: 'legendary',
    },
    {
        id: '2',
        title: 'Ocean of Floating Lanterns',
        thumbnailEmoji: '🏮',
        price: 28,
        status: 'live',
        views: 8200,
        sales: 18,
        rarity: 'epic',
    },
    {
        id: '3',
        title: 'New Dream Submission',
        thumbnailEmoji: '✨',
        price: 35,
        status: 'processing',
        views: 0,
        sales: 0,
        rarity: 'rare',
    },
]

export default function DashboardPage() {
    const { user } = useAuth()
    const [selectedTimeframe, setSelectedTimeframe] = useState('7d')

    const stats = [
        {
            label: 'Total Earnings',
            value: formatCurrency(mockStats.totalEarnings),
            change: mockStats.earningsChange,
            positive: true,
            icon: DollarSign,
            color: 'from-green-500 to-emerald-500',
        },
        {
            label: 'Pending Balance',
            value: formatCurrency(mockStats.pendingBalance),
            sublabel: 'Available next payout',
            icon: Wallet,
            color: 'from-dream-primary to-dream-accent',
        },
        {
            label: 'Total Sales',
            value: mockStats.totalSales.toString(),
            change: mockStats.salesChange,
            positive: true,
            icon: ShoppingBag,
            color: 'from-dream-aurora to-blue-500',
        },
        {
            label: 'Total Views',
            value: mockStats.totalViews.toLocaleString(),
            icon: Eye,
            color: 'from-dream-sunset to-orange-500',
        },
    ]

    return (
        <div className="min-h-screen pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                    <div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-3xl font-display font-bold text-white mb-2"
                        >
                            Welcome back, {user?.username || 'Dreamer'}! 👋
                        </motion.h1>
                        <p className="text-gray-400">
                            Here&apos;s what&apos;s happening with your dreams
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <select
                            value={selectedTimeframe}
                            onChange={(e) => setSelectedTimeframe(e.target.value)}
                            className="input-dream !py-2 !px-4 cursor-pointer"
                        >
                            <option value="7d">Last 7 days</option>
                            <option value="30d">Last 30 days</option>
                            <option value="90d">Last 90 days</option>
                            <option value="all">All time</option>
                        </select>
                        <Link href="/sell" className="btn-dream flex items-center gap-2 !py-2.5">
                            <Plus className="w-5 h-5" />
                            <span className="hidden sm:inline">Sell Dream</span>
                        </Link>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card p-6"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                                    <stat.icon className="w-6 h-6 text-white" />
                                </div>
                                {stat.change !== undefined && (
                                    <div className={`flex items-center gap-1 text-sm ${stat.positive ? 'text-green-400' : 'text-red-400'}`}>
                                        {stat.positive ? (
                                            <ArrowUpRight className="w-4 h-4" />
                                        ) : (
                                            <ArrowDownRight className="w-4 h-4" />
                                        )}
                                        {stat.change}%
                                    </div>
                                )}
                            </div>
                            <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
                            <p className="text-sm text-gray-400">{stat.sublabel || stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Recent Sales */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="lg:col-span-2 glass-card p-6"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold text-white">Recent Sales</h2>
                            <Link href="/sales" className="text-sm text-dream-accent hover:text-dream-glow flex items-center gap-1">
                                View all <ChevronRight className="w-4 h-4" />
                            </Link>
                        </div>

                        <div className="space-y-4">
                            {mockRecentSales.map(sale => (
                                <div
                                    key={sale.id}
                                    className="flex items-center justify-between p-4 rounded-xl bg-dream-cosmic hover:bg-dream-cosmic/80 transition-colors"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-dream-nebula to-dream-dark flex items-center justify-center">
                                            <span className="text-2xl">{sale.dream.thumbnailEmoji}</span>
                                        </div>
                                        <div>
                                            <p className="font-medium text-white">{sale.dream.title}</p>
                                            <p className="text-sm text-gray-400">
                                                Sold to {sale.buyer} • {formatRelativeDate(sale.date)}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold text-green-400">+{formatCurrency(sale.earning)}</p>
                                        <p className="text-xs text-gray-500">from {formatCurrency(sale.amount)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Quick Actions */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="glass-card p-6"
                    >
                        <h2 className="text-lg font-semibold text-white mb-6">Quick Actions</h2>

                        <div className="space-y-3">
                            <Link
                                href="/sell"
                                className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-dream-primary/20 to-dream-accent/10 border border-dream-primary/30 hover:border-dream-primary/50 transition-colors group"
                            >
                                <div className="w-10 h-10 rounded-xl bg-dream-primary flex items-center justify-center">
                                    <Sparkles className="w-5 h-5 text-white" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium text-white group-hover:text-dream-glow transition-colors">
                                        Sell New Dream
                                    </p>
                                    <p className="text-xs text-gray-400">Share your dream world</p>
                                </div>
                                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                            </Link>

                            <Link
                                href="/payouts"
                                className="flex items-center gap-4 p-4 rounded-xl bg-dream-cosmic hover:bg-dream-cosmic/80 transition-colors group"
                            >
                                <div className="w-10 h-10 rounded-xl bg-dream-aurora/20 flex items-center justify-center">
                                    <CreditCard className="w-5 h-5 text-dream-aurora" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium text-white group-hover:text-dream-glow transition-colors">
                                        Request Payout
                                    </p>
                                    <p className="text-xs text-gray-400">
                                        {formatCurrency(mockStats.pendingBalance)} available
                                    </p>
                                </div>
                                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                            </Link>

                            <Link
                                href="/analytics"
                                className="flex items-center gap-4 p-4 rounded-xl bg-dream-cosmic hover:bg-dream-cosmic/80 transition-colors group"
                            >
                                <div className="w-10 h-10 rounded-xl bg-dream-sunset/20 flex items-center justify-center">
                                    <TrendingUp className="w-5 h-5 text-dream-sunset" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium text-white group-hover:text-dream-glow transition-colors">
                                        View Analytics
                                    </p>
                                    <p className="text-xs text-gray-400">Track your performance</p>
                                </div>
                                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                            </Link>
                        </div>
                    </motion.div>
                </div>

                {/* My Dreams */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="glass-card p-6 mt-8"
                >
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-semibold text-white">My Dreams</h2>
                        <Link href="/my-dreams" className="text-sm text-dream-accent hover:text-dream-glow flex items-center gap-1">
                            View all <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {mockDreams.map(dream => (
                            <Link key={dream.id} href={`/dream/${dream.id}`}>
                                <div className="dream-card cursor-pointer">
                                    <div className="h-32 bg-gradient-to-br from-dream-cosmic to-dream-nebula flex items-center justify-center">
                                        <span className="text-5xl">{dream.thumbnailEmoji}</span>
                                    </div>
                                    <div className="p-4">
                                        <div className="flex items-start justify-between gap-2 mb-2">
                                            <h3 className="font-medium text-white line-clamp-1">{dream.title}</h3>
                                            <span className={`status-${dream.status} flex-shrink-0 flex items-center gap-1`}>
                                                {dream.status === 'live' ? (
                                                    <CheckCircle className="w-3 h-3" />
                                                ) : dream.status === 'processing' ? (
                                                    <Clock className="w-3 h-3" />
                                                ) : (
                                                    <AlertCircle className="w-3 h-3" />
                                                )}
                                                {dream.status}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-400">
                                                {dream.views.toLocaleString()} views • {dream.sales} sales
                                            </span>
                                            <span className="price-tag">{formatCurrency(dream.price)}</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
