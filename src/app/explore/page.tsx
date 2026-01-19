'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
    Search,
    Filter,
    Grid,
    List,
    Play,
    Eye,
    Heart,
    TrendingUp,
    ChevronDown,
    X,
    Sparkles
} from 'lucide-react'
import { DREAM_CATEGORIES, type DreamRarity, type Dream } from '@/types'
import { formatCurrency, cn } from '@/lib/utils'

// Mock dreams data for demo
const mockDreams: (Dream & { thumbnailEmoji: string })[] = [
    {
        id: '1',
        seller_id: 'user1',
        title: 'Flying Over Crystal Mountains',
        description: 'I was soaring above majestic crystal mountains that sparkled like diamonds in the sunset...',
        video_url: '/videos/dream1.mp4',
        thumbnail_url: '/thumbnails/dream1.jpg',
        thumbnailEmoji: '🏔️',
        price: 45,
        status: 'live',
        rarity: 'legendary',
        rarity_score: 92,
        emotion_tags: ['Wonder', 'Freedom', 'Joy'],
        category: 'Flying',
        view_count: 12400,
        like_count: 890,
        is_premium: true,
        is_4k: true,
        allows_remix: true,
        allows_commercial: false,
        moderation_status: 'safe',
        created_at: '2026-01-15T10:00:00Z',
        updated_at: '2026-01-15T10:00:00Z',
    },
    {
        id: '2',
        seller_id: 'user2',
        title: 'Ocean of Floating Lanterns',
        description: 'An endless ocean filled with thousands of glowing paper lanterns drifting peacefully...',
        video_url: '/videos/dream2.mp4',
        thumbnail_url: '/thumbnails/dream2.jpg',
        thumbnailEmoji: '🏮',
        price: 28,
        status: 'live',
        rarity: 'epic',
        rarity_score: 75,
        emotion_tags: ['Peace', 'Wonder', 'Nostalgia'],
        category: 'Surreal',
        view_count: 8200,
        like_count: 654,
        is_premium: false,
        is_4k: false,
        allows_remix: true,
        allows_commercial: false,
        moderation_status: 'safe',
        created_at: '2026-01-14T15:30:00Z',
        updated_at: '2026-01-14T15:30:00Z',
    },
    {
        id: '3',
        seller_id: 'user3',
        title: 'The Infinite Library',
        description: 'Walking through an impossibly tall library with books that contained every thought ever thought...',
        video_url: '/videos/dream3.mp4',
        thumbnail_url: '/thumbnails/dream3.jpg',
        thumbnailEmoji: '📚',
        price: 35,
        status: 'live',
        rarity: 'epic',
        rarity_score: 68,
        emotion_tags: ['Curiosity', 'Mystery', 'Awe'],
        category: 'Fantasy',
        view_count: 6100,
        like_count: 432,
        is_premium: true,
        is_4k: true,
        allows_remix: false,
        allows_commercial: false,
        moderation_status: 'safe',
        created_at: '2026-01-13T09:00:00Z',
        updated_at: '2026-01-13T09:00:00Z',
    },
    {
        id: '4',
        seller_id: 'user4',
        title: 'Dancing Aurora Borealis',
        description: 'The northern lights came alive, dancing and singing in colors I have never seen before...',
        video_url: '/videos/dream4.mp4',
        thumbnail_url: '/thumbnails/dream4.jpg',
        thumbnailEmoji: '🌌',
        price: 52,
        status: 'live',
        rarity: 'legendary',
        rarity_score: 95,
        emotion_tags: ['Awe', 'Joy', 'Wonder'],
        category: 'Nature',
        view_count: 15300,
        like_count: 1203,
        is_premium: true,
        is_4k: true,
        allows_remix: true,
        allows_commercial: true,
        moderation_status: 'safe',
        created_at: '2026-01-12T20:00:00Z',
        updated_at: '2026-01-12T20:00:00Z',
    },
    {
        id: '5',
        seller_id: 'user5',
        title: 'Underwater City of Gold',
        description: 'I discovered a magnificent golden city beneath the waves, where merpeople greeted me...',
        video_url: '/videos/dream5.mp4',
        thumbnail_url: '/thumbnails/dream5.jpg',
        thumbnailEmoji: '🏛️',
        price: 38,
        status: 'live',
        rarity: 'rare',
        rarity_score: 52,
        emotion_tags: ['Excitement', 'Mystery', 'Wonder'],
        category: 'Adventure',
        view_count: 4500,
        like_count: 298,
        is_premium: false,
        is_4k: false,
        allows_remix: true,
        allows_commercial: false,
        moderation_status: 'safe',
        created_at: '2026-01-11T14:00:00Z',
        updated_at: '2026-01-11T14:00:00Z',
    },
    {
        id: '6',
        seller_id: 'user6',
        title: 'Garden of Living Statues',
        description: 'A peaceful garden where marble statues would come alive when the moon rose...',
        video_url: '/videos/dream6.mp4',
        thumbnail_url: '/thumbnails/dream6.jpg',
        thumbnailEmoji: '🗿',
        price: 22,
        status: 'live',
        rarity: 'rare',
        rarity_score: 45,
        emotion_tags: ['Peace', 'Mystery', 'Curiosity'],
        category: 'Surreal',
        view_count: 3200,
        like_count: 187,
        is_premium: false,
        is_4k: false,
        allows_remix: true,
        allows_commercial: false,
        moderation_status: 'safe',
        created_at: '2026-01-10T11:00:00Z',
        updated_at: '2026-01-10T11:00:00Z',
    },
    {
        id: '7',
        seller_id: 'user7',
        title: 'Time-Frozen Carnival',
        description: 'Everyone at the carnival was frozen in time except me, exploring rides that went on forever...',
        video_url: '/videos/dream7.mp4',
        thumbnail_url: '/thumbnails/dream7.jpg',
        thumbnailEmoji: '🎡',
        price: 18,
        status: 'live',
        rarity: 'common',
        rarity_score: 32,
        emotion_tags: ['Confusion', 'Excitement', 'Curiosity'],
        category: 'Surreal',
        view_count: 2100,
        like_count: 124,
        is_premium: false,
        is_4k: false,
        allows_remix: true,
        allows_commercial: false,
        moderation_status: 'safe',
        created_at: '2026-01-09T16:00:00Z',
        updated_at: '2026-01-09T16:00:00Z',
    },
    {
        id: '8',
        seller_id: 'user8',
        title: 'Meeting My Future Self',
        description: 'I was sitting in a cafe when an older version of myself walked in and shared wisdom...',
        video_url: '/videos/dream8.mp4',
        thumbnail_url: '/thumbnails/dream8.jpg',
        thumbnailEmoji: '☕',
        price: 30,
        status: 'live',
        rarity: 'epic',
        rarity_score: 71,
        emotion_tags: ['Wonder', 'Peace', 'Nostalgia'],
        category: 'Prophetic',
        view_count: 5800,
        like_count: 456,
        is_premium: true,
        is_4k: true,
        allows_remix: false,
        allows_commercial: false,
        moderation_status: 'safe',
        created_at: '2026-01-08T08:00:00Z',
        updated_at: '2026-01-08T08:00:00Z',
    },
]

const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'popular', label: 'Most Popular' },
    { value: 'price_low', label: 'Price: Low to High' },
    { value: 'price_high', label: 'Price: High to Low' },
    { value: 'rarity', label: 'Highest Rarity' },
]

const rarityOptions: { value: DreamRarity; label: string }[] = [
    { value: 'legendary', label: 'Legendary' },
    { value: 'epic', label: 'Epic' },
    { value: 'rare', label: 'Rare' },
    { value: 'common', label: 'Common' },
]

export default function ExplorePage() {
    const [dreams, setDreams] = useState(mockDreams)
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
    const [selectedRarities, setSelectedRarities] = useState<DreamRarity[]>([])
    const [sortBy, setSortBy] = useState('popular')
    const [priceRange, setPriceRange] = useState({ min: 0, max: 100 })
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
    const [showFilters, setShowFilters] = useState(false)

    // Filter and sort dreams
    useEffect(() => {
        let filtered = [...mockDreams]

        // Search filter
        if (searchQuery) {
            const query = searchQuery.toLowerCase()
            filtered = filtered.filter(
                d =>
                    d.title.toLowerCase().includes(query) ||
                    d.description.toLowerCase().includes(query) ||
                    d.emotion_tags.some(t => t.toLowerCase().includes(query))
            )
        }

        // Category filter
        if (selectedCategory) {
            filtered = filtered.filter(d => d.category === selectedCategory)
        }

        // Rarity filter
        if (selectedRarities.length > 0) {
            filtered = filtered.filter(d => selectedRarities.includes(d.rarity))
        }

        // Price filter
        filtered = filtered.filter(
            d => d.price >= priceRange.min && d.price <= priceRange.max
        )

        // Sort
        switch (sortBy) {
            case 'newest':
                filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
                break
            case 'popular':
                filtered.sort((a, b) => b.view_count - a.view_count)
                break
            case 'price_low':
                filtered.sort((a, b) => a.price - b.price)
                break
            case 'price_high':
                filtered.sort((a, b) => b.price - a.price)
                break
            case 'rarity':
                filtered.sort((a, b) => b.rarity_score - a.rarity_score)
                break
        }

        setDreams(filtered)
    }, [searchQuery, selectedCategory, selectedRarities, sortBy, priceRange])

    const clearFilters = () => {
        setSearchQuery('')
        setSelectedCategory(null)
        setSelectedRarities([])
        setPriceRange({ min: 0, max: 100 })
        setSortBy('popular')
    }

    const activeFilterCount =
        (selectedCategory ? 1 : 0) +
        selectedRarities.length +
        (priceRange.min > 0 || priceRange.max < 100 ? 1 : 0)

    return (
        <div className="min-h-screen pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl font-display font-bold mb-4">
                        <span className="text-white">Explore </span>
                        <span className="gradient-text">Dreams</span>
                    </h1>
                    <p className="text-gray-400 max-w-xl mx-auto">
                        Discover and purchase unique dream experiences from dreamers worldwide
                    </p>
                </motion.div>

                {/* Search and Filters Bar */}
                <div className="mb-8">
                    <div className="flex flex-col md:flex-row gap-4">
                        {/* Search Input */}
                        <div className="flex-1 relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search dreams by title, description, or emotion..."
                                className="input-dream pl-12"
                            />
                        </div>

                        {/* Filter Toggle */}
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className={cn(
                                'flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all',
                                showFilters
                                    ? 'bg-dream-primary text-white'
                                    : 'bg-dream-cosmic border border-dream-primary/20 text-gray-300 hover:border-dream-primary/40'
                            )}
                        >
                            <Filter className="w-5 h-5" />
                            Filters
                            {activeFilterCount > 0 && (
                                <span className="px-2 py-0.5 rounded-full bg-dream-accent text-xs text-white">
                                    {activeFilterCount}
                                </span>
                            )}
                        </button>

                        {/* Sort Dropdown */}
                        <div className="relative">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="appearance-none input-dream pr-10 cursor-pointer"
                            >
                                {sortOptions.map(option => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                        </div>

                        {/* View Mode Toggle */}
                        <div className="flex items-center gap-1 p-1 rounded-xl bg-dream-cosmic">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={cn(
                                    'p-3 rounded-lg transition-colors',
                                    viewMode === 'grid' ? 'bg-dream-primary text-white' : 'text-gray-400 hover:text-white'
                                )}
                            >
                                <Grid className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={cn(
                                    'p-3 rounded-lg transition-colors',
                                    viewMode === 'list' ? 'bg-dream-primary text-white' : 'text-gray-400 hover:text-white'
                                )}
                            >
                                <List className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* Expanded Filters */}
                    {showFilters && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-4 p-6 rounded-2xl glass-dark"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="font-semibold text-white">Filters</h3>
                                {activeFilterCount > 0 && (
                                    <button
                                        onClick={clearFilters}
                                        className="text-sm text-dream-accent hover:text-dream-glow transition-colors"
                                    >
                                        Clear all
                                    </button>
                                )}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* Category Filter */}
                                <div>
                                    <p className="text-sm text-gray-400 mb-3">Category</p>
                                    <div className="flex flex-wrap gap-2">
                                        {DREAM_CATEGORIES.slice(0, 8).map(cat => (
                                            <button
                                                key={cat}
                                                onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                                                className={cn(
                                                    'px-3 py-1.5 rounded-lg text-sm transition-all',
                                                    selectedCategory === cat
                                                        ? 'bg-dream-primary text-white'
                                                        : 'bg-dream-cosmic text-gray-300 hover:bg-dream-primary/20'
                                                )}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Rarity Filter */}
                                <div>
                                    <p className="text-sm text-gray-400 mb-3">Rarity</p>
                                    <div className="flex flex-wrap gap-2">
                                        {rarityOptions.map(option => (
                                            <button
                                                key={option.value}
                                                onClick={() => {
                                                    setSelectedRarities(prev =>
                                                        prev.includes(option.value)
                                                            ? prev.filter(r => r !== option.value)
                                                            : [...prev, option.value]
                                                    )
                                                }}
                                                className={cn(
                                                    'px-3 py-1.5 rounded-lg text-sm transition-all',
                                                    selectedRarities.includes(option.value)
                                                        ? `rarity-${option.value}`
                                                        : 'bg-dream-cosmic text-gray-300 hover:bg-dream-primary/20'
                                                )}
                                            >
                                                {option.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Price Range */}
                                <div>
                                    <p className="text-sm text-gray-400 mb-3">Price Range</p>
                                    <div className="flex items-center gap-3">
                                        <input
                                            type="number"
                                            value={priceRange.min}
                                            onChange={(e) => setPriceRange(prev => ({ ...prev, min: Number(e.target.value) }))}
                                            placeholder="Min"
                                            className="input-dream !py-2 w-24 text-center"
                                        />
                                        <span className="text-gray-500">to</span>
                                        <input
                                            type="number"
                                            value={priceRange.max}
                                            onChange={(e) => setPriceRange(prev => ({ ...prev, max: Number(e.target.value) }))}
                                            placeholder="Max"
                                            className="input-dream !py-2 w-24 text-center"
                                        />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>

                {/* Results Count */}
                <div className="flex items-center justify-between mb-6">
                    <p className="text-gray-400">
                        Showing <span className="text-white font-semibold">{dreams.length}</span> dreams
                    </p>
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery('')}
                            className="flex items-center gap-1 text-sm text-dream-accent hover:text-dream-glow"
                        >
                            <X className="w-4 h-4" />
                            Clear search
                        </button>
                    )}
                </div>

                {/* Dreams Grid */}
                {dreams.length > 0 ? (
                    <div
                        className={cn(
                            'grid gap-6',
                            viewMode === 'grid'
                                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                                : 'grid-cols-1'
                        )}
                    >
                        {dreams.map((dream, index) => (
                            <motion.div
                                key={dream.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Link href={`/dream/${dream.id}`}>
                                    <div
                                        className={cn(
                                            'dream-card group cursor-pointer',
                                            viewMode === 'list' ? 'flex' : ''
                                        )}
                                    >
                                        {/* Thumbnail */}
                                        <div
                                            className={cn(
                                                'relative bg-gradient-to-br from-dream-cosmic to-dream-nebula flex items-center justify-center',
                                                viewMode === 'grid' ? 'h-52' : 'w-48 h-32 flex-shrink-0'
                                            )}
                                        >
                                            <span className="text-6xl filter drop-shadow-2xl group-hover:scale-110 transition-transform">
                                                {dream.thumbnailEmoji}
                                            </span>

                                            {/* Play Overlay */}
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                                                    <Play className="w-5 h-5 text-white fill-white" />
                                                </div>
                                            </div>

                                            {/* Badges */}
                                            <div className="absolute top-3 left-3 flex items-center gap-2">
                                                <span className={`rarity-${dream.rarity}`}>
                                                    {dream.rarity.charAt(0).toUpperCase() + dream.rarity.slice(1)}
                                                </span>
                                                {dream.is_4k && (
                                                    <span className="px-2 py-0.5 rounded-full bg-dream-aurora/20 text-dream-aurora text-xs font-semibold border border-dream-aurora/30">
                                                        4K
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className={cn('p-5', viewMode === 'list' ? 'flex-1' : '')}>
                                            <h3 className="font-semibold text-white mb-2 line-clamp-1 group-hover:text-dream-glow transition-colors">
                                                {dream.title}
                                            </h3>

                                            {viewMode === 'list' && (
                                                <p className="text-sm text-gray-400 line-clamp-2 mb-3">
                                                    {dream.description}
                                                </p>
                                            )}

                                            <div className="flex flex-wrap gap-1 mb-3">
                                                {dream.emotion_tags.slice(0, 3).map(tag => (
                                                    <span
                                                        key={tag}
                                                        className="px-2 py-0.5 rounded-full bg-dream-primary/10 text-dream-glow text-xs"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>

                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3 text-xs text-gray-500">
                                                    <span className="flex items-center gap-1">
                                                        <Eye className="w-3 h-3" />
                                                        {dream.view_count.toLocaleString()}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Heart className="w-3 h-3" />
                                                        {dream.like_count.toLocaleString()}
                                                    </span>
                                                </div>
                                                <span className="price-tag">{formatCurrency(dream.price)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                    >
                        <Sparkles className="w-16 h-16 text-dream-primary/40 mx-auto mb-6" />
                        <h3 className="text-xl font-semibold text-white mb-2">No dreams found</h3>
                        <p className="text-gray-400 mb-6">
                            Try adjusting your filters or search query
                        </p>
                        <button
                            onClick={clearFilters}
                            className="btn-ghost"
                        >
                            Clear all filters
                        </button>
                    </motion.div>
                )}

                {/* Load More */}
                {dreams.length > 0 && dreams.length >= 8 && (
                    <div className="text-center mt-12">
                        <button className="btn-ghost">
                            Load More Dreams
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}
