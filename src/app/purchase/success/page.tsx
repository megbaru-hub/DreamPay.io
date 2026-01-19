'use client'

import React from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { CheckCircle, Play, Box, ArrowRight } from 'lucide-react'

function SuccessContent() {
    const searchParams = useSearchParams()
    const sessionId = searchParams.get('session_id')

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md w-full mx-4"
        >
            <div className="glass-card p-8 text-center">
                {/* Success Icon */}
                <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-green-400" />
                </div>

                <h1 className="text-2xl font-display font-bold text-white mb-2">
                    Purchase Successful!
                </h1>
                <p className="text-gray-400 mb-8">
                    Your dream is now ready to experience. Watch the video or enter the immersive VR world.
                </p>

                {/* Actions */}
                <div className="space-y-3">
                    <Link
                        href="/purchases"
                        className="btn-dream w-full flex items-center justify-center gap-2"
                    >
                        <Play className="w-5 h-5" />
                        View My Purchases
                    </Link>
                    <Link
                        href="/explore"
                        className="btn-ghost w-full flex items-center justify-center gap-2"
                    >
                        Continue Exploring
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>

                {/* Receipt */}
                {sessionId && (
                    <div className="mt-8 pt-6 border-t border-dream-primary/20">
                        <p className="text-xs text-gray-500">
                            Transaction ID: {sessionId.slice(0, 20)}...
                        </p>
                    </div>
                )}
            </div>
        </motion.div>
    )
}

export default function PurchaseSuccessPage() {
    return (
        <div className="min-h-screen pt-24 pb-12 flex items-center justify-center text-white">
            <React.Suspense fallback={
                <div className="flex items-center gap-2">
                    <CheckCircle className="w-6 h-6 animate-pulse text-dream-glow" />
                    <span>Processing purchase...</span>
                </div>
            }>
                <SuccessContent />
            </React.Suspense>
        </div>
    )
}
