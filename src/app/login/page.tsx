'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import {
    Phone,
    Lock,
    ArrowRight,
    Loader2,
    Moon,
    Shield,
    Zap,
    CheckCircle
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'
import { validatePhoneET, formatPhoneE164 } from '@/lib/utils'

function LoginContent() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const redirect = searchParams.get('redirect') || '/dashboard'

    const { signInWithPhone, verifyOtp } = useAuth()
    const { showSuccess, showError } = useToast()

    const [step, setStep] = useState<'phone' | 'otp'>('phone')
    const [phone, setPhone] = useState('')
    const [otp, setOtp] = useState(['', '', '', '', '', ''])
    const [isLoading, setIsLoading] = useState(false)

    // Handle phone submission
    const handlePhoneSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!validatePhoneET(phone)) {
            showError('Please enter a valid Ethiopian phone number')
            return
        }

        setIsLoading(true)

        try {
            const formattedPhone = formatPhoneE164(phone)
            const result = await signInWithPhone(formattedPhone)

            if (result.success) {
                setStep('otp')
                showSuccess('Verification code sent to your phone!')
            } else {
                showError(result.error || 'Failed to send verification code')
            }
        } catch (error) {
            showError('Something went wrong. Please try again.')
        } finally {
            setIsLoading(false)
        }
    }

    // Handle OTP input
    const handleOtpChange = (index: number, value: string) => {
        if (value.length > 1) {
            // Handle paste
            const digits = value.replace(/\D/g, '').slice(0, 6).split('')
            const newOtp = [...otp]
            digits.forEach((digit, i) => {
                if (index + i < 6) newOtp[index + i] = digit
            })
            setOtp(newOtp)

            // Focus last filled input or next empty
            const lastIndex = Math.min(index + digits.length - 1, 5)
            document.getElementById(`otp-${lastIndex}`)?.focus()
        } else {
            const newOtp = [...otp]
            newOtp[index] = value.replace(/\D/g, '')
            setOtp(newOtp)

            // Auto-focus next input
            if (value && index < 5) {
                document.getElementById(`otp-${index + 1}`)?.focus()
            }
        }
    }

    const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            document.getElementById(`otp-${index - 1}`)?.focus()
        }
    }

    // Handle OTP verification
    const handleOtpSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        const otpString = otp.join('')
        if (otpString.length !== 6) {
            showError('Please enter the complete 6-digit code')
            return
        }

        setIsLoading(true)

        try {
            const formattedPhone = formatPhoneE164(phone)
            const result = await verifyOtp(formattedPhone, otpString)

            if (result.success) {
                showSuccess('Welcome to DreamPay!')
                router.push(redirect)
            } else {
                showError(result.error || 'Invalid verification code')
            }
        } catch (error) {
            showError('Verification failed. Please try again.')
        } finally {
            setIsLoading(false)
        }
    }

    const features = [
        { icon: Shield, text: 'Secure phone verification' },
        { icon: Zap, text: 'Instant access to marketplace' },
        { icon: Moon, text: 'Start selling dreams today' },
    ]

    return (
        <div className="relative w-full max-w-lg">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-8"
            >
                {/* Logo */}
                <div className="text-center mb-8">
                    <Link href="/" className="inline-flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-dream-primary to-dream-accent flex items-center justify-center">
                            <Moon className="w-7 h-7 text-white" />
                        </div>
                        <span className="text-2xl font-display font-bold gradient-text">
                            DreamPay
                        </span>
                    </Link>

                    <h1 className="text-2xl font-display font-bold text-white mb-2">
                        {step === 'phone' ? 'Welcome Back' : 'Verify Your Phone'}
                    </h1>
                    <p className="text-gray-400">
                        {step === 'phone'
                            ? 'Enter your phone number to continue'
                            : `We sent a code to ${phone}`}
                    </p>
                </div>

                {step === 'phone' ? (
                    <form onSubmit={handlePhoneSubmit} className="space-y-6">
                        {/* Phone Input */}
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Phone Number
                            </label>
                            <div className="relative">
                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    placeholder="+251 9XX XXX XXXX"
                                    className="input-dream pl-12"
                                    autoFocus
                                />
                            </div>
                            <p className="text-xs text-gray-500 mt-2">
                                Ethiopian phone numbers only. You&apos;ll receive an SMS with a verification code.
                            </p>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading || !phone}
                            className="btn-dream w-full disabled:opacity-50"
                        >
                            <span className="flex items-center justify-center gap-2">
                                {isLoading ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Sending Code...
                                    </>
                                ) : (
                                    <>
                                        Continue
                                        <ArrowRight className="w-5 h-5" />
                                    </>
                                )}
                            </span>
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleOtpSubmit} className="space-y-6">
                        {/* OTP Inputs */}
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-4 text-center">
                                Enter 6-digit verification code
                            </label>
                            <div className="flex justify-center gap-3">
                                {otp.map((digit, index) => (
                                    <input
                                        key={index}
                                        id={`otp-${index}`}
                                        type="text"
                                        inputMode="numeric"
                                        maxLength={6}
                                        value={digit}
                                        onChange={(e) => handleOtpChange(index, e.target.value)}
                                        onKeyDown={(e) => handleOtpKeyDown(index, e)}
                                        className="w-12 h-14 text-center text-xl font-bold input-dream"
                                        autoFocus={index === 0}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading || otp.join('').length !== 6}
                            className="btn-dream w-full disabled:opacity-50"
                        >
                            <span className="flex items-center justify-center gap-2">
                                {isLoading ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Verifying...
                                    </>
                                ) : (
                                    <>
                                        <Lock className="w-5 h-5" />
                                        Verify & Sign In
                                    </>
                                )}
                            </span>
                        </button>

                        {/* Resend Code */}
                        <div className="text-center">
                            <button
                                type="button"
                                onClick={() => {
                                    setOtp(['', '', '', '', '', ''])
                                    setStep('phone')
                                }}
                                className="text-sm text-dream-accent hover:text-dream-glow transition-colors"
                            >
                                Change phone number
                            </button>
                        </div>
                    </form>
                )}

                {/* Features */}
                <div className="mt-8 pt-8 border-t border-dream-primary/20">
                    <div className="space-y-3">
                        {features.map((feature, index) => (
                            <div key={index} className="flex items-center gap-3 text-sm text-gray-400">
                                <feature.icon className="w-4 h-4 text-dream-glow" />
                                <span>{feature.text}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Terms */}
            <p className="text-center text-xs text-gray-500 mt-6">
                By continuing, you agree to our{' '}
                <Link href="/terms" className="text-dream-accent hover:underline">
                    Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="text-dream-accent hover:underline">
                    Privacy Policy
                </Link>
            </p>
        </div>
    )
}

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center pt-20 pb-12 px-4 relative overflow-hidden text-white">
            {/* Background Decorations */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-dream-primary/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-dream-accent/10 rounded-full blur-3xl" />
            </div>

            <React.Suspense fallback={
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-12 h-12 animate-spin text-dream-glow" />
                    <p className="text-gray-400 animate-pulse">Loading secure authentication...</p>
                </div>
            }>
                <LoginContent />
            </React.Suspense>
        </div>
    )
}
