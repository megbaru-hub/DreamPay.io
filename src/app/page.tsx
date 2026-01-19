'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
    Sparkles,
    Play,
    ArrowRight,
    Zap,
    Shield,
    Globe,
    DollarSign,
    Box,
    Video,
    Headphones,
    ChevronRight,
    Star,
    TrendingUp,
    Users,
    Moon
} from 'lucide-react'

// Featured dream type
interface FeaturedDream {
    id: string
    title: string
    seller: string
    price: number
    thumbnail: string
    rarity: 'common' | 'rare' | 'epic' | 'legendary'
    views: number
}

// Mock featured dreams for demo
const featuredDreams: FeaturedDream[] = [
    {
        id: '1',
        title: 'Flying Over Crystal Mountains',
        seller: 'DreamWeaver',
        price: 45,
        thumbnail: '🏔️',
        rarity: 'legendary',
        views: 12400,
    },
    {
        id: '2',
        title: 'Ocean of Floating Lanterns',
        seller: 'NightVision23',
        price: 28,
        thumbnail: '🏮',
        rarity: 'epic',
        views: 8200,
    },
    {
        id: '3',
        title: 'The Infinite Library',
        seller: 'LucidMaster',
        price: 35,
        thumbnail: '📚',
        rarity: 'epic',
        views: 6100,
    },
    {
        id: '4',
        title: 'Dancing Aurora Borealis',
        seller: 'NorthernDreamer',
        price: 52,
        thumbnail: '🌌',
        rarity: 'legendary',
        views: 15300,
    },
]

const stats = [
    { value: '10K+', label: 'Dreams Listed', icon: Moon },
    { value: '$500K+', label: 'Paid to Sellers', icon: DollarSign },
    { value: '50K+', label: 'VR Experiences', icon: Box },
    { value: '15K+', label: 'Dream Sellers', icon: Users },
]

const features = [
    {
        icon: Video,
        title: 'AI-Generated Videos',
        description: 'Your dream description transforms into cinematic 4K video using cutting-edge AI.',
    },
    {
        icon: Box,
        title: 'Interactive 3D Worlds',
        description: 'Step inside your dreams with browser-based VR. No headset required.',
    },
    {
        icon: Shield,
        title: 'Secure Ownership',
        description: 'Blockchain-verified ownership on Solana. Your dreams, your IP.',
    },
    {
        icon: Zap,
        title: 'Instant Payouts',
        description: 'Get paid via Telebirr, Stripe, or Solana. Weekly payouts, $20 minimum.',
    },
]

const howItWorks = [
    {
        step: 1,
        title: 'Describe Your Dream',
        description: 'Write or voice-record your dream in vivid detail. Our AI loves details!',
        icon: Headphones,
    },
    {
        step: 2,
        title: 'AI Creates Magic',
        description: 'ComfyUI generates a stunning video and 3D scene from your description.',
        icon: Sparkles,
    },
    {
        step: 3,
        title: 'Set Your Price',
        description: 'Our rarity algorithm suggests a price. You keep 88% of every sale.',
        icon: DollarSign,
    },
    {
        step: 4,
        title: 'Buyers Enter Dreams',
        description: 'Buyers watch your video or explore your dream in immersive VR.',
        icon: Globe,
    },
]

export default function HomePage() {
    const [activeFeature, setActiveFeature] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveFeature((prev) => (prev + 1) % features.length)
        }, 4000)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="relative">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
                {/* Animated Background Orbs */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-dream-primary/20 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-dream-accent/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-dream-secondary/10 rounded-full blur-3xl" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark mb-8"
                    >
                        <Sparkles className="w-4 h-4 text-dream-accent" />
                        <span className="text-sm font-medium gradient-text">World&apos;s First Dream Marketplace</span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold mb-6"
                    >
                        <span className="text-white">Turn Your </span>
                        <span className="gradient-text">Dreams</span>
                        <br />
                        <span className="text-white">Into </span>
                        <span className="gradient-text-aurora">Reality</span>
                    </motion.h1>

                    {/* Subheadline */}
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl text-gray-400 max-w-2xl mx-auto mb-10"
                    >
                        Describe your dreams. AI creates stunning videos & 3D worlds.
                        Sell them to buyers worldwide. Enter any dream in browser VR.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
                    >
                        <Link href="/sell" className="btn-dream group">
                            <span className="flex items-center gap-2">
                                Start Selling Dreams
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </Link>
                        <Link href="/explore" className="btn-ghost group">
                            <span className="flex items-center gap-2">
                                <Play className="w-5 h-5" />
                                Explore Dreams
                            </span>
                        </Link>
                    </motion.div>

                    {/* Hero Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
                    >
                        {stats.map((stat, index) => (
                            <div key={index} className="glass-card p-6 text-center group">
                                <stat.icon className="w-8 h-8 text-dream-glow mx-auto mb-3 group-hover:scale-110 transition-transform" />
                                <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                                <div className="text-sm text-gray-400">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="w-6 h-10 rounded-full border-2 border-dream-primary/50 flex justify-center pt-2"
                    >
                        <div className="w-1.5 h-3 bg-dream-primary rounded-full" />
                    </motion.div>
                </div>
            </section>

            {/* Featured Dreams Section */}
            <section className="relative py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl font-display font-bold mb-4">
                            <span className="text-white">Trending </span>
                            <span className="gradient-text">Dreams</span>
                        </h2>
                        <p className="text-gray-400 max-w-xl mx-auto">
                            Explore the most popular dreams from our community of dreamers
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {featuredDreams.map((dream, index) => (
                            <motion.div
                                key={dream.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Link href={`/dream/${dream.id}`}>
                                    <div className="dream-card group cursor-pointer">
                                        {/* Thumbnail */}
                                        <div className="relative h-48 bg-gradient-to-br from-dream-cosmic to-dream-nebula flex items-center justify-center">
                                            <span className="text-6xl filter drop-shadow-2xl group-hover:scale-110 transition-transform">
                                                {dream.thumbnail}
                                            </span>

                                            {/* Play Overlay */}
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                                                    <Play className="w-6 h-6 text-white fill-white" />
                                                </div>
                                            </div>

                                            {/* Rarity Badge */}
                                            <div className="absolute top-3 left-3">
                                                <span className={`rarity-${dream.rarity}`}>
                                                    {dream.rarity.charAt(0).toUpperCase() + dream.rarity.slice(1)}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="p-5">
                                            <h3 className="font-semibold text-white mb-2 line-clamp-1 group-hover:text-dream-glow transition-colors">
                                                {dream.title}
                                            </h3>
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm text-gray-400">by {dream.seller}</span>
                                                <span className="price-tag">${dream.price}</span>
                                            </div>
                                            <div className="flex items-center gap-2 mt-3 text-xs text-gray-500">
                                                <TrendingUp className="w-3 h-3" />
                                                <span>{dream.views.toLocaleString()} views</span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link href="/explore" className="btn-ghost inline-flex items-center gap-2">
                            View All Dreams
                            <ChevronRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="relative py-24 overflow-hidden">
                {/* Background Glow */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/2 left-0 w-1/2 h-96 bg-dream-primary/10 blur-3xl" />
                    <div className="absolute top-1/2 right-0 w-1/2 h-96 bg-dream-accent/10 blur-3xl" />
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl font-display font-bold mb-4">
                            <span className="text-white">Why </span>
                            <span className="gradient-text">DreamPay?</span>
                        </h2>
                        <p className="text-gray-400 max-w-xl mx-auto">
                            The most advanced dream-to-reality platform powered by AI
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                onMouseEnter={() => setActiveFeature(index)}
                                className={`
                  glass-card p-8 cursor-pointer transition-all duration-500
                  ${activeFeature === index ? 'border-dream-primary/50 shadow-dream' : ''}
                `}
                            >
                                <div className={`
                  w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500
                  ${activeFeature === index
                                        ? 'bg-gradient-to-br from-dream-primary to-dream-accent'
                                        : 'bg-dream-cosmic'
                                    }
                `}>
                                    <feature.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="relative py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl font-display font-bold mb-4">
                            <span className="text-white">How It </span>
                            <span className="gradient-text">Works</span>
                        </h2>
                        <p className="text-gray-400 max-w-xl mx-auto">
                            From dream to marketplace in 4 simple steps
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {howItWorks.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                                className="relative"
                            >
                                {/* Connection Line */}
                                {index < howItWorks.length - 1 && (
                                    <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-dream-primary/50 to-transparent -translate-y-1/2 z-0" />
                                )}

                                <div className="relative z-10 text-center">
                                    {/* Step Number */}
                                    <div className="relative inline-flex mb-6">
                                        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-dream-primary/20 to-dream-accent/10 flex items-center justify-center">
                                            <item.icon className="w-10 h-10 text-dream-glow" />
                                        </div>
                                        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-dream-primary to-dream-accent flex items-center justify-center text-sm font-bold">
                                            {item.step}
                                        </div>
                                    </div>

                                    <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
                                    <p className="text-gray-400 text-sm">{item.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials/Social Proof */}
            <section className="relative py-24 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl font-display font-bold mb-4">
                            <span className="text-white">Loved by </span>
                            <span className="gradient-text">Dreamers</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            {
                                quote: "I made $2,500 in my first month selling my lucid dreams. The AI generation is mind-blowing!",
                                author: "Abebe T.",
                                role: "Dream Seller",
                                rating: 5,
                            },
                            {
                                quote: "Entering someone else's dream in VR is an experience I can't describe. Pure magic.",
                                author: "Sarah M.",
                                role: "Dream Collector",
                                rating: 5,
                            },
                            {
                                quote: "Finally, a platform that values our subconscious creativity. The future is here!",
                                author: "Dawit K.",
                                role: "Top Seller",
                                rating: 5,
                            },
                        ].map((testimonial, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="glass-card p-8"
                            >
                                <div className="flex gap-1 mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                                    ))}
                                </div>
                                <p className="text-gray-300 mb-6 italic">&ldquo;{testimonial.quote}&rdquo;</p>
                                <div>
                                    <p className="font-semibold text-white">{testimonial.author}</p>
                                    <p className="text-sm text-dream-glow">{testimonial.role}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative py-24">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative rounded-3xl overflow-hidden"
                    >
                        {/* Background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-dream-primary via-dream-secondary to-dream-accent opacity-90" />
                        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10" />

                        {/* Content */}
                        <div className="relative z-10 py-16 px-8 text-center">
                            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                                Ready to Share Your Dreams?
                            </h2>
                            <p className="text-xl text-white/80 mb-10 max-w-xl mx-auto">
                                Join thousands of dreamers earning money from their subconscious creativity.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Link
                                    href="/sell"
                                    className="px-8 py-4 rounded-2xl bg-white text-dream-primary font-semibold hover:bg-white/90 transition-colors flex items-center gap-2"
                                >
                                    Start Selling Now
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                                <Link
                                    href="/explore"
                                    className="px-8 py-4 rounded-2xl border-2 border-white text-white font-semibold hover:bg-white/10 transition-colors"
                                >
                                    Browse Dreams
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
