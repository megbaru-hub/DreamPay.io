import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { AuthProvider } from '@/context/AuthContext'
import { ToastProvider } from '@/context/ToastContext'

export const metadata: Metadata = {
    metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://dreampay.io'),
    title: 'DreamPay.io – World\'s First Dream Sharing Marketplace',
    description: 'Sell your dreams. Users sell personal dream descriptions that are transformed into cinematic video + interactive 3D scenes. Buyers pay to own, view, and enter dreams in browser VR.',
    keywords: 'dreams, marketplace, VR, virtual reality, AI, 3D, video, NFT, Solana, cryptocurrency',
    authors: [{ name: 'Megb', url: 'https://dreampay.io' }],
    openGraph: {
        title: 'DreamPay.io – World\'s First Dream Sharing Marketplace',
        description: 'Turn your dreams into immersive experiences. Sell dream descriptions, buy cinematic dream videos and 3D scenes.',
        url: 'https://dreampay.io',
        siteName: 'DreamPay.io',
        images: [
            {
                url: '/og-image.png',
                width: 1200,
                height: 630,
                alt: 'DreamPay.io - Dream Sharing Marketplace',
            },
        ],
        locale: 'en_US',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'DreamPay.io – Dream Sharing Marketplace',
        description: 'Turn your dreams into immersive VR experiences',
        images: ['/og-image.png'],
    },
    robots: {
        index: true,
        follow: true,
    },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <head>
                <link rel="icon" href="/favicon.ico" />
                <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
                <meta name="theme-color" content="#7C3AED" />
            </head>
            <body className="antialiased">
                <ToastProvider>
                    <AuthProvider>
                        {/* Cosmic Background */}
                        <div className="cosmic-bg" />
                        <div className="stars-bg" />

                        {/* Main Content */}
                        <div className="relative z-10 flex flex-col min-h-screen">
                            <Navbar />
                            <main className="flex-1">
                                {children}
                            </main>
                            <Footer />
                        </div>
                    </AuthProvider>
                </ToastProvider>
            </body>
        </html>
    )
}
