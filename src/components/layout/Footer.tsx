'use client'

import React from 'react'
import Link from 'next/link'
import { Moon, Twitter, Github, Mail, MapPin, Heart } from 'lucide-react'

const footerLinks = {
    marketplace: [
        { label: 'Explore Dreams', href: '/explore' },
        { label: 'Top Sellers', href: '/sellers' },
        { label: 'New Arrivals', href: '/explore?sort=newest' },
        { label: 'Legendary Dreams', href: '/explore?rarity=legendary' },
    ],
    sellers: [
        { label: 'Start Selling', href: '/sell' },
        { label: 'Seller Guide', href: '/seller-guide' },
        { label: 'Pricing Calculator', href: '/pricing' },
        { label: 'Payout Info', href: '/payouts' },
    ],
    company: [
        { label: 'About Us', href: '/about' },
        { label: 'How It Works', href: '/how-it-works' },
        { label: 'Blog', href: '/blog' },
        { label: 'Careers', href: '/careers' },
    ],
    legal: [
        { label: 'Terms of Service', href: '/terms' },
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Content Policy', href: '/content-policy' },
        { label: 'Refund Policy', href: '/refunds' },
    ],
}

export const Footer: React.FC = () => {
    return (
        <footer className="relative mt-20">
            {/* Gradient Border */}
            <div className="h-px bg-gradient-to-r from-transparent via-dream-primary/50 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-2 md:grid-cols-6 gap-8 lg:gap-12">
                    {/* Brand Column */}
                    <div className="col-span-2">
                        <Link href="/" className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-dream-primary to-dream-accent flex items-center justify-center">
                                <Moon className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-display font-bold gradient-text">
                                DreamPay
                            </span>
                        </Link>
                        <p className="text-gray-400 text-sm mb-6 max-w-xs">
                            The world&apos;s first dream sharing marketplace. Turn your dreams into
                            immersive cinematic experiences and VR worlds.
                        </p>

                        {/* Location Badge */}
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                            <MapPin className="w-4 h-4" />
                            <span>Built in Addis Ababa, Ethiopia 🇪🇹</span>
                        </div>

                        {/* Social Links */}
                        <div className="flex items-center gap-3">
                            <a
                                href="https://twitter.com/dreampay_io"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-dream-primary/20 hover:text-dream-primary transition-all"
                            >
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a
                                href="https://github.com/dreampay"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-dream-primary/20 hover:text-dream-primary transition-all"
                            >
                                <Github className="w-5 h-5" />
                            </a>
                            <a
                                href="mailto:hello@dreampay.io"
                                className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-dream-primary/20 hover:text-dream-primary transition-all"
                            >
                                <Mail className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Marketplace</h3>
                        <ul className="space-y-3">
                            {footerLinks.marketplace.map(link => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 text-sm hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">For Sellers</h3>
                        <ul className="space-y-3">
                            {footerLinks.sellers.map(link => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 text-sm hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Company</h3>
                        <ul className="space-y-3">
                            {footerLinks.company.map(link => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 text-sm hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Legal</h3>
                        <ul className="space-y-3">
                            {footerLinks.legal.map(link => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 text-sm hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} DreamPay.io. All rights reserved.
                    </p>
                    <p className="text-gray-500 text-sm flex items-center gap-1">
                        Made with <Heart className="w-4 h-4 text-dream-accent" /> by Megb
                    </p>
                </div>
            </div>

            {/* Decorative Background */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
                <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-dream-primary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-dream-accent/5 rounded-full blur-3xl" />
            </div>
        </footer>
    )
}
