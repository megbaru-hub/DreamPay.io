'use client'

import React, { createContext, useContext, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react'

type ToastType = 'success' | 'error' | 'info' | 'warning'

interface Toast {
    id: string
    message: string
    type: ToastType
    duration?: number
}

interface ToastContextType {
    showToast: (message: string, type?: ToastType, duration?: number) => void
    showSuccess: (message: string) => void
    showError: (message: string) => void
    showInfo: (message: string) => void
    showWarning: (message: string) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export const useToast = () => {
    const context = useContext(ToastContext)
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider')
    }
    return context
}

const toastIcons = {
    success: CheckCircle,
    error: AlertCircle,
    info: Info,
    warning: AlertTriangle,
}

const toastStyles = {
    success: 'from-green-500/20 to-emerald-500/10 border-green-500/40 text-green-400',
    error: 'from-red-500/20 to-rose-500/10 border-red-500/40 text-red-400',
    info: 'from-blue-500/20 to-cyan-500/10 border-blue-500/40 text-blue-400',
    warning: 'from-yellow-500/20 to-orange-500/10 border-yellow-500/40 text-yellow-400',
}

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [toasts, setToasts] = useState<Toast[]>([])

    const removeToast = useCallback((id: string) => {
        setToasts(prev => prev.filter(toast => toast.id !== id))
    }, [])

    const showToast = useCallback((message: string, type: ToastType = 'info', duration = 4000) => {
        const id = Math.random().toString(36).substring(2)
        const toast: Toast = { id, message, type, duration }

        setToasts(prev => [...prev, toast])

        if (duration > 0) {
            setTimeout(() => removeToast(id), duration)
        }
    }, [removeToast])

    const showSuccess = useCallback((message: string) => showToast(message, 'success'), [showToast])
    const showError = useCallback((message: string) => showToast(message, 'error', 6000), [showToast])
    const showInfo = useCallback((message: string) => showToast(message, 'info'), [showToast])
    const showWarning = useCallback((message: string) => showToast(message, 'warning', 5000), [showToast])

    return (
        <ToastContext.Provider value={{ showToast, showSuccess, showError, showInfo, showWarning }}>
            {children}

            {/* Toast Container */}
            <div className="fixed top-4 right-4 z-[100] flex flex-col gap-3 max-w-md w-full pointer-events-none">
                <AnimatePresence mode="popLayout">
                    {toasts.map(toast => {
                        const Icon = toastIcons[toast.type]
                        return (
                            <motion.div
                                key={toast.id}
                                initial={{ opacity: 0, x: 100, scale: 0.9 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                exit={{ opacity: 0, x: 100, scale: 0.9 }}
                                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                className={`
                  pointer-events-auto flex items-start gap-3 p-4 rounded-2xl
                  bg-gradient-to-r ${toastStyles[toast.type]}
                  border backdrop-blur-xl shadow-lg
                `}
                            >
                                <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                                <p className="flex-1 text-sm font-medium text-white/90">{toast.message}</p>
                                <button
                                    onClick={() => removeToast(toast.id)}
                                    className="flex-shrink-0 p-1 rounded-lg hover:bg-white/10 transition-colors"
                                >
                                    <X className="w-4 h-4 text-white/60" />
                                </button>
                            </motion.div>
                        )
                    })}
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    )
}
