'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
    LayoutDashboard,
    Users,
    ShoppingBag,
    AlertTriangle,
    DollarSign,
    TrendingUp,
    Eye,
    Check,
    X,
    Clock,
    ChevronRight,
    Search,
    Filter,
    RefreshCw,
    Shield,
    Flag,
    Ban,
    CheckCircle
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'
import { formatCurrency, formatRelativeDate, cn } from '@/lib/utils'

// Mock admin data
const mockStats = {
    totalRevenue: 45680,
    totalUsers: 1250,
    totalDreams: 856,
    pendingModeration: 12,
    todaySales: 2340,
    weeklyGrowth: 18.5,
}

const mockModerationQueue = [
    {
        id: '1',
        dream: {
            id: 'd1',
            title: 'Nightmare in the Dark Forest',
            description: 'A terrifying dream where shadowy figures chase me through an endless forest...',
            thumbnailEmoji: '🌲',
            seller: { username: 'NightDreamer' },
        },
        reason: 'Auto-flagged: Potential violent content',
        ai_confidence: 0.78,
        created_at: '2026-01-19T10:30:00Z',
    },
    {
        id: '2',
        dream: {
            id: 'd2',
            title: 'The Forbidden Gate',
            description: 'Standing before an ancient gate with strange symbols that seemed to whisper...',
            thumbnailEmoji: '🚪',
            seller: { username: 'MysticVisions' },
        },
        reason: 'Reported by user: Inappropriate symbolism',
        ai_confidence: 0.45,
        created_at: '2026-01-19T08:15:00Z',
    },
    {
        id: '3',
        dream: {
            id: 'd3',
            title: 'Flying with Angels',
            description: 'I was soaring through golden clouds with beings of pure light...',
            thumbnailEmoji: '👼',
            seller: { username: 'SpiritualDreamer' },
        },
        reason: 'Auto-flagged: Religious content review',
        ai_confidence: 0.32,
        created_at: '2026-01-18T22:00:00Z',
    },
]

const mockRecentTransactions = [
    { id: '1', type: 'sale', amount: 45, user: 'DreamWeaver', date: '2026-01-19T15:30:00Z' },
    { id: '2', type: 'payout', amount: -500, user: 'LucidMaster', date: '2026-01-19T14:00:00Z' },
    { id: '3', type: 'sale', amount: 28, user: 'NightVision23', date: '2026-01-19T12:45:00Z' },
    { id: '4', type: 'refund', amount: -35, user: 'System', date: '2026-01-19T11:00:00Z' },
    { id: '5', type: 'sale', amount: 52, user: 'NorthernDreamer', date: '2026-01-19T10:30:00Z' },
]

type Tab = 'overview' | 'moderation' | 'users' | 'transactions'

export default function AdminPage() {
    const { user } = useAuth()
    const { showSuccess, showError } = useToast()
    const [activeTab, setActiveTab] = useState<Tab>('overview')
    const [isProcessing, setIsProcessing] = useState<string | null>(null)

    const handleApprove = async (id: string) => {
        setIsProcessing(id)
        await new Promise(resolve => setTimeout(resolve, 1000))
        showSuccess('Dream approved and published!')
        setIsProcessing(null)
    }

    const handleReject = async (id: string) => {
        setIsProcessing(id)
        await new Promise(resolve => setTimeout(resolve, 1000))
        showSuccess('Dream rejected and seller notified.')
        setIsProcessing(null)
    }

    const tabs = [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'moderation', label: 'Moderation', icon: Shield, badge: mockStats.pendingModeration },
        { id: 'users', label: 'Users', icon: Users },
        { id: 'transactions', label: 'Transactions', icon: DollarSign },
    ]

    const stats = [
        { label: 'Total Revenue', value: formatCurrency(mockStats.totalRevenue), icon: DollarSign, color: 'text-green-400' },
        { label: 'Total Users', value: mockStats.totalUsers.toLocaleString(), icon: Users, color: 'text-blue-400' },
        { label: 'Dreams Listed', value: mockStats.totalDreams.toLocaleString(), icon: Eye, color: 'text-purple-400' },
        { label: 'Pending Review', value: mockStats.pendingModeration.toString(), icon: AlertTriangle, color: 'text-yellow-400' },
    ]

    // Check if user is admin
    if (!user?.is_admin) {
        return (
            <div className="min-h-screen pt-24 pb-12 flex items-center justify-center">
                <div className="text-center">
                    <Shield className="w-16 h-16 text-red-400 mx-auto mb-4" />
                    <h1 className="text-2xl font-bold text-white mb-2">Access Denied</h1>
                    <p className="text-gray-400">You don&apos;t have permission to view this page.</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <h1 className="text-3xl font-display font-bold text-white mb-2">
                        Admin Dashboard
                    </h1>
                    <p className="text-gray-400">
                        Manage the DreamPay marketplace
                    </p>
                </motion.div>

                {/* Tabs */}
                <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as Tab)}
                            className={cn(
                                'flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all whitespace-nowrap',
                                activeTab === tab.id
                                    ? 'bg-dream-primary text-white'
                                    : 'bg-dream-cosmic text-gray-300 hover:text-white'
                            )}
                        >
                            <tab.icon className="w-5 h-5" />
                            {tab.label}
                            {tab.badge && (
                                <span className="px-2 py-0.5 rounded-full bg-red-500 text-xs text-white">
                                    {tab.badge}
                                </span>
                            )}
                        </button>
                    ))}
                </div>

                {/* Content */}
                {activeTab === 'overview' && (
                    <div className="space-y-8">
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="glass-card p-6"
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <stat.icon className={cn('w-8 h-8', stat.color)} />
                                        <TrendingUp className="w-4 h-4 text-green-400" />
                                    </div>
                                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                                    <p className="text-sm text-gray-400">{stat.label}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Recent Transactions */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="glass-card p-6"
                        >
                            <h2 className="text-lg font-semibold text-white mb-6">Recent Transactions</h2>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="text-left text-sm text-gray-400 border-b border-dream-primary/20">
                                            <th className="pb-3 font-medium">Type</th>
                                            <th className="pb-3 font-medium">User</th>
                                            <th className="pb-3 font-medium">Amount</th>
                                            <th className="pb-3 font-medium">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-dream-primary/10">
                                        {mockRecentTransactions.map(tx => (
                                            <tr key={tx.id} className="text-sm">
                                                <td className="py-4">
                                                    <span className={cn(
                                                        'px-2 py-1 rounded-full text-xs font-medium',
                                                        tx.type === 'sale' && 'bg-green-500/20 text-green-400',
                                                        tx.type === 'payout' && 'bg-blue-500/20 text-blue-400',
                                                        tx.type === 'refund' && 'bg-red-500/20 text-red-400'
                                                    )}>
                                                        {tx.type}
                                                    </span>
                                                </td>
                                                <td className="py-4 text-white">{tx.user}</td>
                                                <td className={cn('py-4 font-medium', tx.amount >= 0 ? 'text-green-400' : 'text-red-400')}>
                                                    {tx.amount >= 0 ? '+' : ''}{formatCurrency(tx.amount)}
                                                </td>
                                                <td className="py-4 text-gray-400">{formatRelativeDate(tx.date)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>
                    </div>
                )}

                {activeTab === 'moderation' && (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-semibold text-white">
                                Moderation Queue ({mockModerationQueue.length})
                            </h2>
                            <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-white">
                                <RefreshCw className="w-4 h-4" />
                                Refresh
                            </button>
                        </div>

                        <div className="space-y-4">
                            {mockModerationQueue.map((item, index) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="glass-card p-6"
                                >
                                    <div className="flex flex-col lg:flex-row gap-6">
                                        {/* Dream Preview */}
                                        <div className="flex gap-4 flex-1">
                                            <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-dream-cosmic to-dream-nebula flex items-center justify-center flex-shrink-0">
                                                <span className="text-4xl">{item.dream.thumbnailEmoji}</span>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-semibold text-white mb-1">{item.dream.title}</h3>
                                                <p className="text-sm text-gray-400 line-clamp-2 mb-2">
                                                    {item.dream.description}
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    by {item.dream.seller.username} • {formatRelativeDate(item.created_at)}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Flag Info & Actions */}
                                        <div className="lg:w-80 flex flex-col gap-4">
                                            <div className="p-3 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                                                <div className="flex items-start gap-2">
                                                    <Flag className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                                                    <div>
                                                        <p className="text-sm text-yellow-400 font-medium">{item.reason}</p>
                                                        <p className="text-xs text-gray-400 mt-1">
                                                            AI Confidence: {Math.round(item.ai_confidence * 100)}%
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleApprove(item.id)}
                                                    disabled={isProcessing === item.id}
                                                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30 transition-colors disabled:opacity-50"
                                                >
                                                    <CheckCircle className="w-5 h-5" />
                                                    Approve
                                                </button>
                                                <button
                                                    onClick={() => handleReject(item.id)}
                                                    disabled={isProcessing === item.id}
                                                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 transition-colors disabled:opacity-50"
                                                >
                                                    <Ban className="w-5 h-5" />
                                                    Reject
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}

                            {mockModerationQueue.length === 0 && (
                                <div className="text-center py-12">
                                    <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
                                    <p className="text-lg font-medium text-white">All caught up!</p>
                                    <p className="text-gray-400">No dreams pending review.</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {activeTab === 'users' && (
                    <div className="glass-card p-6">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="relative flex-1">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search users..."
                                    className="input-dream pl-12"
                                />
                            </div>
                            <button className="flex items-center gap-2 px-4 py-3 rounded-xl bg-dream-cosmic text-gray-300">
                                <Filter className="w-5 h-5" />
                                Filters
                            </button>
                        </div>

                        <p className="text-center text-gray-400 py-12">
                            User management interface - Coming soon
                        </p>
                    </div>
                )}

                {activeTab === 'transactions' && (
                    <div className="glass-card p-6">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="relative flex-1">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search transactions..."
                                    className="input-dream pl-12"
                                />
                            </div>
                            <button className="flex items-center gap-2 px-4 py-3 rounded-xl bg-dream-cosmic text-gray-300">
                                <Filter className="w-5 h-5" />
                                Filters
                            </button>
                        </div>

                        <p className="text-center text-gray-400 py-12">
                            Transaction history interface - Coming soon
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}
