'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Moon,
    Menu,
    X,
    Wallet,
    User,
    LogOut,
    Plus,
    ShoppingBag,
    LayoutDashboard,
    Sparkles
} from 'lucide-react'
import Image from 'next/image'
import { useAuth } from '@/context/AuthContext'
import { formatCurrency } from '@/lib/utils'

const navLinks = [
    { href: '/explore', label: 'Explore Dreams' },
    { href: '/how-it-works', label: 'How It Works' },
    { href: '/pricing', label: 'Pricing' },
]

export const Navbar: React.FC = () => {
    const pathname = usePathname()
    const { user, isAuthenticated, signOut } = useAuth()
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false)
        setIsUserMenuOpen(false)
    }, [pathname])

    return (
        <header
            className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${isScrolled
                    ? 'py-3 bg-dream-darker/80 backdrop-blur-xl border-b border-dream-primary/10'
                    : 'py-5 bg-transparent'
                }
      `}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <nav className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-dream-primary to-dream-accent flex items-center justify-center group-hover:shadow-dream transition-shadow">
                            <Moon className="w-6 h-6 text-white" />
                            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-dream-secondary to-dream-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <span className="text-xl font-display font-bold gradient-text">
                            DreamPay
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map(link => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`
                  text-sm font-medium transition-colors relative
                  ${pathname === link.href
                                        ? 'text-white'
                                        : 'text-gray-400 hover:text-white'
                                    }
                `}
                            >
                                {link.label}
                                {pathname === link.href && (
                                    <motion.div
                                        layoutId="navbar-indicator"
                                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-dream-primary to-dream-accent rounded-full"
                                    />
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* Desktop Auth Section */}
                    <div className="hidden md:flex items-center gap-4">
                        {isAuthenticated && user ? (
                            <>
                                {/* Balance Display */}
                                <div className="flex items-center gap-2 px-4 py-2 rounded-xl glass-dark">
                                    <Wallet className="w-4 h-4 text-dream-glow" />
                                    <span className="text-sm font-semibold text-white">
                                        {formatCurrency(user.balance)}
                                    </span>
                                </div>

                                {/* Sell Dream Button */}
                                <Link
                                    href="/sell"
                                    className="btn-dream flex items-center gap-2 !py-2.5 !px-5"
                                >
                                    <Plus className="w-4 h-4" />
                                    <span>Sell Dream</span>
                                </Link>

                                {/* User Menu */}
                                <div className="relative">
                                    <button
                                        onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                        className="flex items-center gap-2 p-2 rounded-xl hover:bg-white/5 transition-colors"
                                    >
                                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-dream-primary to-dream-accent flex items-center justify-center">
                                            {user.avatar_url ? (
                                                <Image
                                                    src={user.avatar_url}
                                                    alt={user.username || 'User'}
                                                    width={36}
                                                    height={36}
                                                    className="w-full h-full object-cover rounded-xl"
                                                />
                                            ) : (
                                                <User className="w-5 h-5 text-white" />
                                            )}
                                        </div>
                                    </button>

                                    <AnimatePresence>
                                        {isUserMenuOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                transition={{ duration: 0.15 }}
                                                className="absolute right-0 top-full mt-2 w-56 py-2 rounded-2xl glass-dark border border-dream-primary/20 shadow-dream"
                                            >
                                                <div className="px-4 py-3 border-b border-white/10">
                                                    <p className="text-sm font-semibold text-white">
                                                        {user.username || 'Dream Seller'}
                                                    </p>
                                                    <p className="text-xs text-gray-400">{user.phone}</p>
                                                </div>

                                                <div className="py-2">
                                                    <Link
                                                        href="/dashboard"
                                                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                                                    >
                                                        <LayoutDashboard className="w-4 h-4" />
                                                        Dashboard
                                                    </Link>
                                                    <Link
                                                        href="/my-dreams"
                                                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                                                    >
                                                        <Sparkles className="w-4 h-4" />
                                                        My Dreams
                                                    </Link>
                                                    <Link
                                                        href="/purchases"
                                                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                                                    >
                                                        <ShoppingBag className="w-4 h-4" />
                                                        Purchases
                                                    </Link>
                                                    {user.is_admin && (
                                                        <Link
                                                            href="/admin"
                                                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-dream-accent hover:bg-white/5 transition-colors"
                                                        >
                                                            <LayoutDashboard className="w-4 h-4" />
                                                            Admin Panel
                                                        </Link>
                                                    )}
                                                </div>

                                                <div className="border-t border-white/10 pt-2">
                                                    <button
                                                        onClick={signOut}
                                                        className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                                                    >
                                                        <LogOut className="w-4 h-4" />
                                                        Sign Out
                                                    </button>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="btn-ghost !py-2.5 !px-5"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    href="/sell"
                                    className="btn-dream flex items-center gap-2 !py-2.5 !px-5"
                                >
                                    <Sparkles className="w-4 h-4" />
                                    <span>Start Selling</span>
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 rounded-xl hover:bg-white/10 transition-colors"
                    >
                        {isMobileMenuOpen ? (
                            <X className="w-6 h-6 text-white" />
                        ) : (
                            <Menu className="w-6 h-6 text-white" />
                        )}
                    </button>
                </nav>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden overflow-hidden"
                    >
                        <div className="px-4 py-6 bg-dream-darker/95 backdrop-blur-xl border-t border-dream-primary/10">
                            <div className="flex flex-col gap-4">
                                {navLinks.map(link => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className={`
                      text-lg font-medium py-2
                      ${pathname === link.href ? 'text-white' : 'text-gray-400'}
                    `}
                                    >
                                        {link.label}
                                    </Link>
                                ))}

                                <div className="h-px bg-white/10 my-2" />

                                {isAuthenticated && user ? (
                                    <>
                                        <div className="flex items-center gap-3 py-2">
                                            <Wallet className="w-5 h-5 text-dream-glow" />
                                            <span className="font-semibold">{formatCurrency(user.balance)}</span>
                                        </div>
                                        <Link href="/dashboard" className="text-lg font-medium py-2 text-gray-400">
                                            Dashboard
                                        </Link>
                                        <Link href="/sell" className="btn-dream text-center mt-2">
                                            <span>Sell Dream</span>
                                        </Link>
                                        <button
                                            onClick={signOut}
                                            className="text-red-400 text-left py-2 font-medium"
                                        >
                                            Sign Out
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link href="/login" className="text-lg font-medium py-2 text-gray-400">
                                            Sign In
                                        </Link>
                                        <Link href="/sell" className="btn-dream text-center mt-2">
                                            <span>Start Selling</span>
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}
