'use client'

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import type { User } from '@/types'

interface AuthState {
    user: User | null
    loading: boolean
    isAuthenticated: boolean
}

interface AuthContextType extends AuthState {
    signInWithPhone: (phone: string) => Promise<{ success: boolean; error?: string }>
    verifyOtp: (phone: string, otp: string) => Promise<{ success: boolean; error?: string }>
    signOut: () => Promise<void>
    updateProfile: (data: Partial<User>) => Promise<{ success: boolean; error?: string }>
    refreshBalance: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [state, setState] = useState<AuthState>({
        user: null,
        loading: true,
        isAuthenticated: false,
    })

    // Fetch user profile from database
    const fetchUserProfile = useCallback(async (userId: string): Promise<User | null> => {
        try {
            const { data, error } = await supabase
                .from('users')
                .select('*')
                .eq('id', userId)
                .single()

            if (error) throw error
            return data
        } catch (error) {
            console.error('Error fetching user profile:', error)
            return null
        }
    }, [])

    // Initialize auth state
    useEffect(() => {
        const initAuth = async () => {
            try {
                const { data: { session } } = await supabase.auth.getSession()

                if (session?.user) {
                    const profile = await fetchUserProfile(session.user.id)
                    setState({
                        user: profile,
                        loading: false,
                        isAuthenticated: !!profile,
                    })
                } else {
                    setState({ user: null, loading: false, isAuthenticated: false })
                }
            } catch (error) {
                console.error('Auth initialization error:', error)
                setState({ user: null, loading: false, isAuthenticated: false })
            }
        }

        initAuth()

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (event: string, session: any) => {
                if (event === 'SIGNED_IN' && session?.user) {
                    const profile = await fetchUserProfile(session.user.id)
                    setState({
                        user: profile,
                        loading: false,
                        isAuthenticated: !!profile,
                    })
                } else if (event === 'SIGNED_OUT') {
                    setState({ user: null, loading: false, isAuthenticated: false })
                }
            }
        )

        return () => subscription.unsubscribe()
    }, [fetchUserProfile])

    // Sign in with phone (sends OTP)
    const signInWithPhone = async (phone: string): Promise<{ success: boolean; error?: string }> => {
        try {
            const { error } = await supabase.auth.signInWithOtp({
                phone,
                options: {
                    channel: 'sms',
                },
            })

            if (error) throw error
            return { success: true }
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Failed to send OTP'
            return { success: false, error: message }
        }
    }

    // Verify OTP
    const verifyOtp = async (phone: string, otp: string): Promise<{ success: boolean; error?: string }> => {
        try {
            const { data, error } = await supabase.auth.verifyOtp({
                phone,
                token: otp,
                type: 'sms',
            })

            if (error) throw error

            // Create user profile if doesn't exist
            if (data.user) {
                const existingProfile = await fetchUserProfile(data.user.id)

                if (!existingProfile) {
                    const { error: insertError } = await supabase.from('users').insert({
                        id: data.user.id,
                        phone,
                        balance: 0,
                        total_earned: 0,
                        total_spent: 0,
                        is_admin: false,
                        is_verified: true,
                    } as never)

                    if (insertError) throw insertError

                    const profile = await fetchUserProfile(data.user.id)
                    setState({
                        user: profile,
                        loading: false,
                        isAuthenticated: !!profile,
                    })
                }
            }

            return { success: true }
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Failed to verify OTP'
            return { success: false, error: message }
        }
    }

    // Sign out
    const signOut = async () => {
        await supabase.auth.signOut()
        setState({ user: null, loading: false, isAuthenticated: false })
    }

    // Update profile
    const updateProfile = async (data: Partial<User>): Promise<{ success: boolean; error?: string }> => {
        if (!state.user) return { success: false, error: 'Not authenticated' }

        try {
            const { error } = await supabase
                .from('users')
                .update({ ...data, updated_at: new Date().toISOString() } as never)
                .eq('id', state.user.id)

            if (error) throw error

            setState(prev => ({
                ...prev,
                user: prev.user ? { ...prev.user, ...data } : null,
            }))

            return { success: true }
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Failed to update profile'
            return { success: false, error: message }
        }
    }

    // Refresh user balance
    const refreshBalance = async () => {
        if (!state.user) return

        const profile = await fetchUserProfile(state.user.id)
        if (profile) {
            setState(prev => ({
                ...prev,
                user: profile,
            }))
        }
    }

    return (
        <AuthContext.Provider
            value={{
                ...state,
                signInWithPhone,
                verifyOtp,
                signOut,
                updateProfile,
                refreshBalance,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}
