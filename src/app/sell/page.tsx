'use client'

import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import {
    Mic,
    MicOff,
    Upload,
    Sparkles,
    DollarSign,
    Tag,
    FileText,
    ChevronRight,
    ChevronLeft,
    Check,
    AlertCircle,
    Loader2,
    Info,
    Volume2,
    X
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'
import { DREAM_CATEGORIES, EMOTION_TAGS, COMMISSION_RATES } from '@/types'
import { calculateRarityScore, suggestPrice, formatCurrency, cn } from '@/lib/utils'

const steps = [
    { id: 1, title: 'Dream Details', icon: FileText },
    { id: 2, title: 'Emotions & Category', icon: Tag },
    { id: 3, title: 'Pricing', icon: DollarSign },
    { id: 4, title: 'Review & Submit', icon: Check },
]

export default function SellDreamPage() {
    const router = useRouter()
    const { isAuthenticated, user } = useAuth()
    const { showSuccess, showError, showInfo } = useToast()

    const [currentStep, setCurrentStep] = useState(1)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isRecording, setIsRecording] = useState(false)
    const [recordingTime, setRecordingTime] = useState(0)
    const mediaRecorderRef = useRef<MediaRecorder | null>(null)
    const recordingIntervalRef = useRef<NodeJS.Timeout | null>(null)

    // Form data
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        voiceFile: null as File | null,
        category: '',
        emotionTags: [] as string[],
        price: COMMISSION_RATES.MINIMUM_PRICE as number,
        isPremium: false,
        allowsRemix: true,
    })

    // Calculated values
    const [rarityData, setRarityData] = useState<{
        score: number
        rarity: 'common' | 'rare' | 'epic' | 'legendary'
        suggestedPrice: number
    } | null>(null)

    // Calculate rarity when description or tags change
    const updateRarity = () => {
        if (formData.description.length > 50 && formData.emotionTags.length > 0) {
            const { score, rarity } = calculateRarityScore(
                formData.description,
                formData.emotionTags,
                formData.category
            )
            const suggested = suggestPrice(rarity, score)
            setRarityData({ score, rarity, suggestedPrice: suggested })

            // Auto-update price if user hasn't manually changed it
            if (formData.price === COMMISSION_RATES.MINIMUM_PRICE) {
                setFormData(prev => ({ ...prev, price: suggested }))
            }
        }
    }

    // Voice recording handlers
    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
            const mediaRecorder = new MediaRecorder(stream)
            const chunks: Blob[] = []

            mediaRecorder.ondataavailable = (e) => chunks.push(e.data)
            mediaRecorder.onstop = () => {
                const blob = new Blob(chunks, { type: 'audio/webm' })
                const file = new File([blob], 'voice-recording.webm', { type: 'audio/webm' })
                setFormData(prev => ({ ...prev, voiceFile: file }))
                stream.getTracks().forEach(track => track.stop())
            }

            mediaRecorderRef.current = mediaRecorder
            mediaRecorder.start()
            setIsRecording(true)
            setRecordingTime(0)

            recordingIntervalRef.current = setInterval(() => {
                setRecordingTime(prev => prev + 1)
            }, 1000)

            showInfo('Recording started. Describe your dream in detail!')
        } catch (error) {
            showError('Could not access microphone. Please check permissions.')
        }
    }

    const stopRecording = () => {
        if (mediaRecorderRef.current) {
            mediaRecorderRef.current.stop()
            setIsRecording(false)
            if (recordingIntervalRef.current) {
                clearInterval(recordingIntervalRef.current)
            }
            showSuccess('Voice recording saved!')
        }
    }

    const removeVoiceFile = () => {
        setFormData(prev => ({ ...prev, voiceFile: null }))
        setRecordingTime(0)
    }

    // Form validation
    const validateStep = (step: number): boolean => {
        switch (step) {
            case 1:
                if (!formData.title.trim()) {
                    showError('Please enter a title for your dream')
                    return false
                }
                if (formData.description.trim().length < 100) {
                    showError('Description must be at least 100 characters')
                    return false
                }
                return true
            case 2:
                if (!formData.category) {
                    showError('Please select a category')
                    return false
                }
                if (formData.emotionTags.length === 0) {
                    showError('Please select at least one emotion')
                    return false
                }
                return true
            case 3:
                if (formData.price < COMMISSION_RATES.MINIMUM_PRICE) {
                    showError(`Minimum price is ${formatCurrency(COMMISSION_RATES.MINIMUM_PRICE)}`)
                    return false
                }
                return true
            default:
                return true
        }
    }

    const nextStep = () => {
        if (validateStep(currentStep)) {
            if (currentStep === 2) updateRarity()
            setCurrentStep(prev => Math.min(prev + 1, 4))
        }
    }

    const prevStep = () => {
        setCurrentStep(prev => Math.max(prev - 1, 1))
    }

    // Submit handler
    const handleSubmit = async () => {
        if (!isAuthenticated) {
            showError('Please sign in to submit a dream')
            router.push('/login?redirect=/sell')
            return
        }

        setIsSubmitting(true)

        try {
            // In a real app, this would call the API
            await new Promise(resolve => setTimeout(resolve, 2000))

            showSuccess('Dream submitted successfully! AI generation will begin shortly.')
            router.push('/my-dreams')
        } catch (error) {
            showError('Failed to submit dream. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    // Calculate earnings
    const platformFee = formData.price * COMMISSION_RATES.PLATFORM_COMMISSION
    const sellerEarning = formData.price - platformFee
    const totalWithMint = formData.price + COMMISSION_RATES.MINTING_FEE

    return (
        <div className="min-h-screen pt-24 pb-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl font-display font-bold mb-4">
                        <span className="text-white">Sell Your </span>
                        <span className="gradient-text">Dream</span>
                    </h1>
                    <p className="text-gray-400 max-w-xl mx-auto">
                        Describe your dream and our AI will transform it into a cinematic video and 3D experience
                    </p>
                </motion.div>

                {/* Progress Steps */}
                <div className="mb-12">
                    <div className="flex items-center justify-between max-w-2xl mx-auto">
                        {steps.map((step, index) => (
                            <React.Fragment key={step.id}>
                                <div className="flex flex-col items-center">
                                    <div
                                        className={cn(
                                            'w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300',
                                            currentStep >= step.id
                                                ? 'bg-gradient-to-br from-dream-primary to-dream-accent shadow-dream'
                                                : 'bg-dream-cosmic border border-dream-primary/20'
                                        )}
                                    >
                                        {currentStep > step.id ? (
                                            <Check className="w-6 h-6 text-white" />
                                        ) : (
                                            <step.icon className="w-6 h-6 text-white" />
                                        )}
                                    </div>
                                    <span className={cn(
                                        'text-xs mt-2 hidden sm:block',
                                        currentStep >= step.id ? 'text-white' : 'text-gray-500'
                                    )}>
                                        {step.title}
                                    </span>
                                </div>
                                {index < steps.length - 1 && (
                                    <div className={cn(
                                        'flex-1 h-0.5 mx-4 transition-colors duration-300',
                                        currentStep > step.id
                                            ? 'bg-gradient-to-r from-dream-primary to-dream-accent'
                                            : 'bg-dream-cosmic'
                                    )} />
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>

                {/* Form Container */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card p-8"
                >
                    <AnimatePresence mode="wait">
                        {/* Step 1: Dream Details */}
                        {currentStep === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Dream Title *
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.title}
                                        onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                                        placeholder="e.g., Flying Over Crystal Mountains"
                                        className="input-dream"
                                        maxLength={100}
                                    />
                                    <p className="text-xs text-gray-500 mt-1">
                                        {formData.title.length}/100 characters
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Dream Description *
                                    </label>
                                    <textarea
                                        value={formData.description}
                                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                                        placeholder="Describe your dream in vivid detail. Include colors, sounds, sensations, and any unusual elements. The more detail you provide, the better the AI can recreate your dream..."
                                        className="textarea-dream min-h-[200px]"
                                    />
                                    <div className="flex justify-between mt-1">
                                        <p className="text-xs text-gray-500">
                                            {formData.description.length} characters (min 100)
                                        </p>
                                        {formData.description.length >= 100 && (
                                            <span className="text-xs text-green-400 flex items-center gap-1">
                                                <Check className="w-3 h-3" /> Good length!
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Voice Recording Option */}
                                <div className="border border-dream-primary/20 rounded-2xl p-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-dream-aurora/20 flex items-center justify-center flex-shrink-0">
                                            <Mic className="w-6 h-6 text-dream-aurora" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-white mb-1">Voice Recording (Optional)</h3>
                                            <p className="text-sm text-gray-400 mb-4">
                                                Prefer to speak? Record your dream description for better AI understanding.
                                            </p>

                                            {formData.voiceFile ? (
                                                <div className="flex items-center justify-between p-3 rounded-xl bg-dream-cosmic">
                                                    <div className="flex items-center gap-3">
                                                        <Volume2 className="w-5 h-5 text-dream-glow" />
                                                        <span className="text-sm">
                                                            Recording ({Math.floor(recordingTime / 60)}:{(recordingTime % 60).toString().padStart(2, '0')})
                                                        </span>
                                                    </div>
                                                    <button
                                                        onClick={removeVoiceFile}
                                                        className="p-1 hover:bg-white/10 rounded"
                                                    >
                                                        <X className="w-4 h-4 text-gray-400" />
                                                    </button>
                                                </div>
                                            ) : isRecording ? (
                                                <button
                                                    onClick={stopRecording}
                                                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/20 border border-red-500/40 text-red-400 hover:bg-red-500/30 transition-colors"
                                                >
                                                    <MicOff className="w-4 h-4" />
                                                    Stop Recording ({recordingTime}s)
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={startRecording}
                                                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-dream-aurora/20 border border-dream-aurora/40 text-dream-aurora hover:bg-dream-aurora/30 transition-colors"
                                                >
                                                    <Mic className="w-4 h-4" />
                                                    Start Recording
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* Step 2: Category & Emotions */}
                        {currentStep === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-4">
                                        Dream Category *
                                    </label>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                                        {DREAM_CATEGORIES.map(category => (
                                            <button
                                                key={category}
                                                onClick={() => setFormData(prev => ({ ...prev, category }))}
                                                className={cn(
                                                    'px-4 py-3 rounded-xl text-sm font-medium transition-all',
                                                    formData.category === category
                                                        ? 'bg-gradient-to-r from-dream-primary to-dream-accent text-white shadow-dream'
                                                        : 'bg-dream-cosmic border border-dream-primary/20 text-gray-300 hover:border-dream-primary/40'
                                                )}
                                            >
                                                {category}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-4">
                                        Emotions Present * <span className="text-gray-500">(Select all that apply)</span>
                                    </label>
                                    <div className="flex flex-wrap gap-2">
                                        {EMOTION_TAGS.map(emotion => (
                                            <button
                                                key={emotion}
                                                onClick={() => {
                                                    const current = formData.emotionTags
                                                    const updated = current.includes(emotion)
                                                        ? current.filter(e => e !== emotion)
                                                        : [...current, emotion]
                                                    setFormData(prev => ({ ...prev, emotionTags: updated }))
                                                }}
                                                className={cn(
                                                    'px-4 py-2 rounded-full text-sm font-medium transition-all',
                                                    formData.emotionTags.includes(emotion)
                                                        ? 'bg-gradient-to-r from-dream-accent/80 to-dream-primary/80 text-white'
                                                        : 'bg-dream-cosmic border border-dream-primary/20 text-gray-300 hover:border-dream-accent/40'
                                                )}
                                            >
                                                {emotion}
                                            </button>
                                        ))}
                                    </div>
                                    <p className="text-xs text-gray-500 mt-2">
                                        {formData.emotionTags.length} selected
                                    </p>
                                </div>
                            </motion.div>
                        )}

                        {/* Step 3: Pricing */}
                        {currentStep === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                {/* Rarity Display */}
                                {rarityData && (
                                    <div className="p-6 rounded-2xl bg-gradient-to-br from-dream-cosmic to-dream-nebula border border-dream-primary/30">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="font-semibold text-white">Dream Rarity Analysis</h3>
                                            <span className={`rarity-${rarityData.rarity}`}>
                                                {rarityData.rarity.charAt(0).toUpperCase() + rarityData.rarity.slice(1)}
                                            </span>
                                        </div>
                                        <div className="h-3 rounded-full bg-dream-dark overflow-hidden mb-2">
                                            <div
                                                className="h-full rounded-full bg-gradient-to-r from-dream-primary via-dream-accent to-dream-sunset transition-all duration-500"
                                                style={{ width: `${rarityData.score}%` }}
                                            />
                                        </div>
                                        <p className="text-sm text-gray-400">
                                            Rarity Score: {rarityData.score}/100 • Suggested Price: {formatCurrency(rarityData.suggestedPrice)}
                                        </p>
                                    </div>
                                )}

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-4">
                                        Set Your Price *
                                    </label>
                                    <div className="flex items-center gap-4">
                                        <div className="relative flex-1">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                                            <input
                                                type="number"
                                                value={formData.price}
                                                onChange={(e) => setFormData(prev => ({ ...prev, price: Math.max(COMMISSION_RATES.MINIMUM_PRICE, Number(e.target.value)) }))}
                                                min={COMMISSION_RATES.MINIMUM_PRICE}
                                                className="input-dream pl-8"
                                            />
                                        </div>
                                        {rarityData && (
                                            <button
                                                onClick={() => setFormData(prev => ({ ...prev, price: rarityData.suggestedPrice }))}
                                                className="px-4 py-3 rounded-xl bg-dream-aurora/20 border border-dream-aurora/40 text-dream-aurora text-sm font-medium hover:bg-dream-aurora/30 transition-colors"
                                            >
                                                Use Suggested
                                            </button>
                                        )}
                                    </div>
                                    <p className="text-xs text-gray-500 mt-2">
                                        Minimum price: {formatCurrency(COMMISSION_RATES.MINIMUM_PRICE)}
                                    </p>
                                </div>

                                {/* Earnings Breakdown */}
                                <div className="p-6 rounded-2xl bg-dream-cosmic">
                                    <h4 className="font-semibold text-white mb-4">Earnings Breakdown</h4>
                                    <div className="space-y-3">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-400">Sale Price</span>
                                            <span className="text-white">{formatCurrency(formData.price)}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-400">Platform Fee (12%)</span>
                                            <span className="text-red-400">-{formatCurrency(platformFee)}</span>
                                        </div>
                                        <div className="h-px bg-dream-primary/20" />
                                        <div className="flex justify-between font-semibold">
                                            <span className="text-white">Your Earnings</span>
                                            <span className="gradient-text text-lg">{formatCurrency(sellerEarning)}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Premium Options */}
                                <div className="space-y-4">
                                    <label className="flex items-center justify-between p-4 rounded-xl bg-dream-cosmic cursor-pointer group">
                                        <div className="flex items-center gap-3">
                                            <Sparkles className="w-5 h-5 text-dream-sunset" />
                                            <div>
                                                <p className="font-medium text-white">Premium 4K Render</p>
                                                <p className="text-xs text-gray-400">Higher quality video + faster processing</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-sm text-dream-sunset">+${COMMISSION_RATES.PREMIUM_4K_FEE}</span>
                                            <input
                                                type="checkbox"
                                                checked={formData.isPremium}
                                                onChange={(e) => setFormData(prev => ({ ...prev, isPremium: e.target.checked }))}
                                                className="w-5 h-5 rounded accent-dream-primary"
                                            />
                                        </div>
                                    </label>

                                    <label className="flex items-center justify-between p-4 rounded-xl bg-dream-cosmic cursor-pointer group">
                                        <div className="flex items-center gap-3">
                                            <Tag className="w-5 h-5 text-dream-glow" />
                                            <div>
                                                <p className="font-medium text-white">Allow Remix</p>
                                                <p className="text-xs text-gray-400">Let buyers edit & customize your dream</p>
                                            </div>
                                        </div>
                                        <input
                                            type="checkbox"
                                            checked={formData.allowsRemix}
                                            onChange={(e) => setFormData(prev => ({ ...prev, allowsRemix: e.target.checked }))}
                                            className="w-5 h-5 rounded accent-dream-primary"
                                        />
                                    </label>
                                </div>
                            </motion.div>
                        )}

                        {/* Step 4: Review */}
                        {currentStep === 4 && (
                            <motion.div
                                key="step4"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <h3 className="text-xl font-semibold text-white mb-4">Review Your Dream</h3>

                                <div className="space-y-4">
                                    <div className="p-4 rounded-xl bg-dream-cosmic">
                                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Title</p>
                                        <p className="text-white font-medium">{formData.title}</p>
                                    </div>

                                    <div className="p-4 rounded-xl bg-dream-cosmic">
                                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Description</p>
                                        <p className="text-gray-300 text-sm line-clamp-4">{formData.description}</p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-4 rounded-xl bg-dream-cosmic">
                                            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Category</p>
                                            <p className="text-white">{formData.category}</p>
                                        </div>
                                        <div className="p-4 rounded-xl bg-dream-cosmic">
                                            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Rarity</p>
                                            {rarityData && (
                                                <span className={`rarity-${rarityData.rarity}`}>
                                                    {rarityData.rarity.charAt(0).toUpperCase() + rarityData.rarity.slice(1)}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="p-4 rounded-xl bg-dream-cosmic">
                                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Emotions</p>
                                        <div className="flex flex-wrap gap-2">
                                            {formData.emotionTags.map(tag => (
                                                <span key={tag} className="px-2 py-1 rounded-full bg-dream-primary/20 text-dream-glow text-xs">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="p-4 rounded-xl bg-gradient-to-br from-dream-primary/20 to-dream-accent/10 border border-dream-primary/30">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Your Earnings Per Sale</p>
                                                <p className="text-2xl font-bold gradient-text">{formatCurrency(sellerEarning)}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Buyer Pays</p>
                                                <p className="text-xl font-semibold text-white">{formatCurrency(formData.price)}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Fee Notice */}
                                <div className="flex items-start gap-3 p-4 rounded-xl bg-dream-aurora/10 border border-dream-aurora/20">
                                    <Info className="w-5 h-5 text-dream-aurora flex-shrink-0 mt-0.5" />
                                    <div className="text-sm">
                                        <p className="text-dream-aurora font-medium">Minting Fee</p>
                                        <p className="text-gray-400">
                                            A one-time ${COMMISSION_RATES.MINTING_FEE} minting fee will be charged to your balance when your dream goes live.
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div className="flex items-center justify-between mt-10 pt-6 border-t border-dream-primary/20">
                        {currentStep > 1 ? (
                            <button
                                onClick={prevStep}
                                className="flex items-center gap-2 px-6 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                            >
                                <ChevronLeft className="w-5 h-5" />
                                Back
                            </button>
                        ) : (
                            <div />
                        )}

                        {currentStep < 4 ? (
                            <button onClick={nextStep} className="btn-dream">
                                <span className="flex items-center gap-2">
                                    Continue
                                    <ChevronRight className="w-5 h-5" />
                                </span>
                            </button>
                        ) : (
                            <button
                                onClick={handleSubmit}
                                disabled={isSubmitting}
                                className="btn-dream disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <span className="flex items-center gap-2">
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Submitting...
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles className="w-5 h-5" />
                                            Submit Dream
                                        </>
                                    )}
                                </span>
                            </button>
                        )}
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
