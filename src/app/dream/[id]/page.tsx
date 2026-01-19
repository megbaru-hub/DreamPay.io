'use client'

import React, { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
    Play,
    Pause,
    Volume2,
    VolumeX,
    Maximize,
    Box,
    Eye,
    Heart,
    Share2,
    Download,
    ShoppingCart,
    Check,
    User,
    Calendar,
    Tag,
    Sparkles,
    ChevronRight,
    ArrowLeft,
    Headphones,
    Loader2
} from 'lucide-react'
import Image from 'next/image'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'
import { formatCurrency, formatRelativeDate, cn } from '@/lib/utils'
import { COMMISSION_RATES } from '@/types'

// Mock dream data for demo
const mockDreamData = {
    id: '1',
    seller_id: 'user1',
    seller: {
        id: 'user1',
        username: 'DreamWeaver',
        avatar_url: null,
        total_dreams: 24,
        total_sales: 156,
    },
    title: 'Flying Over Crystal Mountains',
    description: `I found myself standing on the edge of a cliff, looking out over an endless expanse of crystal mountains. The peaks sparkled like millions of diamonds catching the sunset light, refracting rainbows across the purple sky.

Without fear, I stepped off the cliff and began to soar. The wind was warm and carried the scent of something sweet, like honey mixed with wildflowers. As I flew higher, I could see the mountains were alive – they were growing, shifting, breathing.

Each crystal formation played a different musical note as the wind passed through them, creating a symphony that seemed to resonate with my very soul. I flew between the peaks, touching the smooth crystal surfaces, feeling the vibrations of ages pulse through my fingertips.

At the highest peak, I found a throne made entirely of clear quartz, and sitting upon it was a version of myself – older, wiser, made of light. They smiled and told me secrets I've forgotten upon waking, but I remember the feeling: pure, infinite possibility.`,
    video_url: '/videos/dream1.mp4',
    video_4k_url: '/videos/dream1-4k.mp4',
    scene_glb: '/scenes/dream1.glb',
    thumbnail_url: '/thumbnails/dream1.jpg',
    thumbnailEmoji: '🏔️',
    price: 45,
    status: 'live',
    rarity: 'legendary',
    rarity_score: 92,
    emotion_tags: ['Wonder', 'Freedom', 'Joy', 'Awe', 'Peace'],
    category: 'Flying',
    duration_seconds: 180,
    view_count: 12400,
    like_count: 890,
    is_premium: true,
    is_4k: true,
    allows_remix: true,
    allows_commercial: false,
    moderation_status: 'safe',
    created_at: '2026-01-15T10:00:00Z',
    published_at: '2026-01-15T12:00:00Z',
}

// Related dreams mock
const relatedDreams = [
    { id: '2', title: 'Ocean of Floating Lanterns', thumbnailEmoji: '🏮', price: 28, rarity: 'epic' },
    { id: '3', title: 'The Infinite Library', thumbnailEmoji: '📚', price: 35, rarity: 'epic' },
    { id: '4', title: 'Dancing Aurora Borealis', thumbnailEmoji: '🌌', price: 52, rarity: 'legendary' },
]

export default function DreamDetailPage() {
    const params = useParams()
    const router = useRouter()
    const { user, isAuthenticated } = useAuth()
    const { showSuccess, showError } = useToast()

    const [dream] = useState(mockDreamData)
    const [isPlaying, setIsPlaying] = useState(false)
    const [isMuted, setIsMuted] = useState(false)
    const [isLiked, setIsLiked] = useState(false)
    const [isPurchasing, setIsPurchasing] = useState(false)
    const [showVRViewer, setShowVRViewer] = useState(false)
    const [hasPurchased, setHasPurchased] = useState(false)

    // Simulate checking if user has purchased
    useEffect(() => {
        // In real app, check purchase status from API
        setHasPurchased(false)
    }, [user])

    const handlePurchase = async () => {
        if (!isAuthenticated) {
            router.push(`/login?redirect=/dream/${params.id}`)
            return
        }

        setIsPurchasing(true)

        try {
            // Simulate purchase API call
            await new Promise(resolve => setTimeout(resolve, 2000))
            setHasPurchased(true)
            showSuccess('Dream purchased successfully! You can now watch and enter the VR experience.')
        } catch (error) {
            showError('Purchase failed. Please try again.')
        } finally {
            setIsPurchasing(false)
        }
    }

    const handleShare = async () => {
        try {
            await navigator.share({
                title: dream.title,
                text: `Check out this amazing dream on DreamPay.io: ${dream.title}`,
                url: window.location.href,
            })
        } catch {
            // Fallback: copy to clipboard
            await navigator.clipboard.writeText(window.location.href)
            showSuccess('Link copied to clipboard!')
        }
    }

    const totalCost = dream.price

    return (
        <div className="min-h-screen pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back Button */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mb-6"
                >
                    <button
                        onClick={() => router.back()}
                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        Back to Explore
                    </button>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Video Player */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="relative aspect-video rounded-3xl overflow-hidden glass-card"
                        >
                            {/* Video Placeholder / Thumbnail */}
                            <div className="absolute inset-0 bg-gradient-to-br from-dream-cosmic via-dream-nebula to-dream-dark flex items-center justify-center">
                                <span className="text-9xl filter drop-shadow-2xl">{dream.thumbnailEmoji}</span>

                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                            </div>

                            {/* Play Button Overlay */}
                            {!isPlaying && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <button
                                        onClick={() => hasPurchased ? setIsPlaying(true) : handlePurchase()}
                                        className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center hover:bg-white/30 transition-all hover:scale-110"
                                    >
                                        <Play className="w-8 h-8 text-white fill-white ml-1" />
                                    </button>
                                </div>
                            )}

                            {/* Video Controls */}
                            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        {hasPurchased && (
                                            <>
                                                <button
                                                    onClick={() => setIsPlaying(!isPlaying)}
                                                    className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                                                >
                                                    {isPlaying ? (
                                                        <Pause className="w-5 h-5 text-white" />
                                                    ) : (
                                                        <Play className="w-5 h-5 text-white fill-white" />
                                                    )}
                                                </button>
                                                <button
                                                    onClick={() => setIsMuted(!isMuted)}
                                                    className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                                                >
                                                    {isMuted ? (
                                                        <VolumeX className="w-5 h-5 text-white" />
                                                    ) : (
                                                        <Volume2 className="w-5 h-5 text-white" />
                                                    )}
                                                </button>
                                                <span className="text-sm text-gray-300">3:00</span>
                                            </>
                                        )}
                                    </div>

                                    <div className="flex items-center gap-2">
                                        {dream.is_4k && hasPurchased && (
                                            <span className="px-2 py-1 rounded bg-dream-aurora/30 text-dream-aurora text-xs font-semibold">
                                                4K
                                            </span>
                                        )}
                                        {hasPurchased && (
                                            <>
                                                <button
                                                    onClick={() => setShowVRViewer(true)}
                                                    className="vr-button !py-2 !px-4"
                                                >
                                                    <Box className="w-4 h-4" />
                                                    Enter VR
                                                </button>
                                                <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                                                    <Maximize className="w-5 h-5 text-white" />
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Rarity Badge */}
                            <div className="absolute top-4 left-4">
                                <span className={`rarity-${dream.rarity}`}>
                                    {dream.rarity.charAt(0).toUpperCase() + dream.rarity.slice(1)}
                                </span>
                            </div>
                        </motion.div>

                        {/* Title and Meta */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <h1 className="text-3xl font-display font-bold text-white mb-4">
                                {dream.title}
                            </h1>

                            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                                <span className="flex items-center gap-2">
                                    <Eye className="w-4 h-4" />
                                    {dream.view_count.toLocaleString()} views
                                </span>
                                <span className="flex items-center gap-2">
                                    <Heart className={cn('w-4 h-4', isLiked && 'fill-dream-accent text-dream-accent')} />
                                    {dream.like_count.toLocaleString()} likes
                                </span>
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    {formatRelativeDate(dream.published_at || dream.created_at)}
                                </span>
                                <span className="flex items-center gap-2">
                                    <Tag className="w-4 h-4" />
                                    {dream.category}
                                </span>
                            </div>
                        </motion.div>

                        {/* Actions */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15 }}
                            className="flex items-center gap-3"
                        >
                            <button
                                onClick={() => setIsLiked(!isLiked)}
                                className={cn(
                                    'flex items-center gap-2 px-4 py-2 rounded-xl transition-all',
                                    isLiked
                                        ? 'bg-dream-accent/20 text-dream-accent border border-dream-accent/40'
                                        : 'bg-dream-cosmic text-gray-300 hover:text-white'
                                )}
                            >
                                <Heart className={cn('w-5 h-5', isLiked && 'fill-current')} />
                                {isLiked ? 'Liked' : 'Like'}
                            </button>
                            <button
                                onClick={handleShare}
                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-dream-cosmic text-gray-300 hover:text-white transition-colors"
                            >
                                <Share2 className="w-5 h-5" />
                                Share
                            </button>
                            {hasPurchased && (
                                <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-dream-cosmic text-gray-300 hover:text-white transition-colors">
                                    <Download className="w-5 h-5" />
                                    Download
                                </button>
                            )}
                        </motion.div>

                        {/* Description */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="glass-card p-6"
                        >
                            <h2 className="text-lg font-semibold text-white mb-4">Dream Description</h2>
                            <p className="text-gray-300 whitespace-pre-line leading-relaxed">
                                {dream.description}
                            </p>

                            {/* Emotion Tags */}
                            <div className="mt-6 pt-6 border-t border-dream-primary/20">
                                <p className="text-sm text-gray-500 mb-3">Emotions in this dream</p>
                                <div className="flex flex-wrap gap-2">
                                    {dream.emotion_tags.map(tag => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1.5 rounded-full bg-dream-primary/10 text-dream-glow text-sm"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* Seller Info */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.25 }}
                            className="glass-card p-6"
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-dream-primary to-dream-accent flex items-center justify-center">
                                        {dream.seller.avatar_url ? (
                                            <Image
                                                src={dream.seller.avatar_url}
                                                alt={dream.seller.username}
                                                width={56}
                                                height={56}
                                                className="w-full h-full object-cover rounded-xl"
                                            />
                                        ) : (
                                            <User className="w-7 h-7 text-white" />
                                        )}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-white">{dream.seller.username}</p>
                                        <p className="text-sm text-gray-400">
                                            {dream.seller.total_dreams} dreams • {dream.seller.total_sales} sales
                                        </p>
                                    </div>
                                </div>
                                <Link
                                    href={`/seller/${dream.seller.id}`}
                                    className="btn-ghost !py-2 !px-4 flex items-center gap-2"
                                >
                                    View Profile
                                    <ChevronRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </motion.div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Purchase Card */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="glass-card p-6 sticky top-28"
                        >
                            {hasPurchased ? (
                                <>
                                    <div className="flex items-center gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/30 mb-6">
                                        <Check className="w-6 h-6 text-green-400" />
                                        <div>
                                            <p className="font-semibold text-green-400">Purchased</p>
                                            <p className="text-sm text-gray-400">You own this dream</p>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <button
                                            onClick={() => setIsPlaying(true)}
                                            className="btn-dream w-full"
                                        >
                                            <span className="flex items-center justify-center gap-2">
                                                <Play className="w-5 h-5" />
                                                Watch Dream
                                            </span>
                                        </button>
                                        <button
                                            onClick={() => setShowVRViewer(true)}
                                            className="w-full vr-button justify-center"
                                        >
                                            <Box className="w-5 h-5" />
                                            Enter VR Experience
                                        </button>
                                        {dream.allows_remix && (
                                            <button className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-dream-cosmic border border-dream-primary/20 text-gray-300 hover:text-white transition-colors">
                                                <Sparkles className="w-5 h-5" />
                                                Remix This Dream
                                            </button>
                                        )}
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="text-center mb-6">
                                        <span className="text-4xl font-bold gradient-text">
                                            {formatCurrency(dream.price)}
                                        </span>
                                        <p className="text-sm text-gray-400 mt-1">One-time purchase</p>
                                    </div>

                                    {/* What's included */}
                                    <div className="space-y-3 mb-6">
                                        <div className="flex items-center gap-3 text-sm">
                                            <Check className="w-4 h-4 text-green-400" />
                                            <span className="text-gray-300">Full HD video download</span>
                                        </div>
                                        {dream.is_4k && (
                                            <div className="flex items-center gap-3 text-sm">
                                                <Check className="w-4 h-4 text-green-400" />
                                                <span className="text-gray-300">4K Ultra HD version</span>
                                            </div>
                                        )}
                                        <div className="flex items-center gap-3 text-sm">
                                            <Check className="w-4 h-4 text-green-400" />
                                            <span className="text-gray-300">Interactive VR experience</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-sm">
                                            <Check className="w-4 h-4 text-green-400" />
                                            <span className="text-gray-300">Unlimited personal use</span>
                                        </div>
                                        {dream.allows_remix && (
                                            <div className="flex items-center gap-3 text-sm">
                                                <Check className="w-4 h-4 text-green-400" />
                                                <span className="text-gray-300">Remix & customize access</span>
                                            </div>
                                        )}
                                    </div>

                                    <button
                                        onClick={handlePurchase}
                                        disabled={isPurchasing}
                                        className="btn-dream w-full mb-4 disabled:opacity-50"
                                    >
                                        <span className="flex items-center justify-center gap-2">
                                            {isPurchasing ? (
                                                <>
                                                    <Loader2 className="w-5 h-5 animate-spin" />
                                                    Processing...
                                                </>
                                            ) : (
                                                <>
                                                    <ShoppingCart className="w-5 h-5" />
                                                    Buy Now – {formatCurrency(totalCost)}
                                                </>
                                            )}
                                        </span>
                                    </button>

                                    <p className="text-xs text-center text-gray-500">
                                        Secure payment via Stripe or Solana Pay
                                    </p>
                                </>
                            )}

                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-dream-primary/20">
                                <div className="text-center">
                                    <p className="text-xl font-bold text-white">{dream.view_count.toLocaleString()}</p>
                                    <p className="text-xs text-gray-500">Views</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-xl font-bold text-white">{dream.like_count.toLocaleString()}</p>
                                    <p className="text-xs text-gray-500">Likes</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-xl font-bold text-white">{dream.rarity_score}</p>
                                    <p className="text-xs text-gray-500">Rarity</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Related Dreams */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="glass-card p-6"
                        >
                            <h3 className="font-semibold text-white mb-4">Related Dreams</h3>
                            <div className="space-y-4">
                                {relatedDreams.map(related => (
                                    <Link key={related.id} href={`/dream/${related.id}`}>
                                        <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-dream-cosmic transition-colors group">
                                            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-dream-cosmic to-dream-nebula flex items-center justify-center flex-shrink-0">
                                                <span className="text-2xl">{related.thumbnailEmoji}</span>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-medium text-white truncate group-hover:text-dream-glow transition-colors">
                                                    {related.title}
                                                </p>
                                                <div className="flex items-center gap-2">
                                                    <span className={`rarity-${related.rarity} text-xs`}>
                                                        {related.rarity}
                                                    </span>
                                                    <span className="price-tag text-xs">${related.price}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* VR Viewer Modal */}
            {showVRViewer && (
                <div className="fixed inset-0 z-50 bg-black">
                    <div className="webxr-info">
                        <h3 className="font-semibold text-white">{dream.title}</h3>
                        <p className="text-sm text-gray-400">Use WASD to move, mouse to look around</p>
                    </div>

                    <div className="webxr-controls">
                        <button className="px-4 py-2 rounded-lg bg-dream-cosmic text-white">
                            <Headphones className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => setShowVRViewer(false)}
                            className="px-6 py-2 rounded-lg bg-red-500/20 text-red-400 border border-red-500/40"
                        >
                            Exit VR
                        </button>
                    </div>

                    {/* A-Frame VR Scene would be rendered here */}
                    <div className="w-full h-full flex items-center justify-center">
                        <div className="text-center">
                            <Box className="w-20 h-20 text-dream-glow mx-auto mb-4 animate-pulse" />
                            <p className="text-xl text-white mb-2">Loading VR Experience...</p>
                            <p className="text-gray-400">3D Scene: {dream.title}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
