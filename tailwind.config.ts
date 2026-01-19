import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                dream: {
                    primary: '#7C3AED',
                    secondary: '#A855F7',
                    accent: '#F472B6',
                    dark: '#0F0A1F',
                    darker: '#080510',
                    light: '#E9D5FF',
                    glow: '#C084FC',
                    cosmic: '#1E1B4B',
                    nebula: '#312E81',
                    aurora: '#06B6D4',
                    sunset: '#FB923C',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Outfit', 'sans-serif'],
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
                'dream-gradient': 'linear-gradient(135deg, #7C3AED 0%, #A855F7 50%, #F472B6 100%)',
                'cosmic-gradient': 'linear-gradient(180deg, #0F0A1F 0%, #1E1B4B 50%, #312E81 100%)',
                'aurora-gradient': 'linear-gradient(135deg, #06B6D4 0%, #7C3AED 50%, #A855F7 100%)',
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
                'shimmer': 'shimmer 2s linear infinite',
                'aurora': 'aurora 15s ease infinite',
                'star-twinkle': 'twinkle 3s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                pulseGlow: {
                    '0%, 100%': { boxShadow: '0 0 20px rgba(124, 58, 237, 0.5)' },
                    '50%': { boxShadow: '0 0 40px rgba(124, 58, 237, 0.8)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
                aurora: {
                    '0%, 100%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' },
                },
                twinkle: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.3' },
                },
            },
            boxShadow: {
                'dream': '0 0 40px rgba(124, 58, 237, 0.3)',
                'dream-lg': '0 0 60px rgba(124, 58, 237, 0.5)',
                'glow': '0 0 20px rgba(192, 132, 252, 0.6)',
                'aurora': '0 0 30px rgba(6, 182, 212, 0.4)',
            },
        },
    },
    plugins: [],
}
export default config
