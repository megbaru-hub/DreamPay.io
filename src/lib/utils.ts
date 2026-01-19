import { COMMISSION_RATES, type DreamRarity } from '@/types'

// Format currency with USD
export const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
    }).format(amount)
}

// Format ETB (Ethiopian Birr)
export const formatETB = (amount: number): string => {
    return new Intl.NumberFormat('en-ET', {
        style: 'currency',
        currency: 'ETB',
        minimumFractionDigits: 2,
    }).format(amount)
}

// Calculate seller earnings after commission
export const calculateSellerEarning = (salePrice: number): number => {
    const platformFee = salePrice * COMMISSION_RATES.PLATFORM_COMMISSION
    return salePrice - platformFee
}

// Calculate platform fee
export const calculatePlatformFee = (salePrice: number): number => {
    return salePrice * COMMISSION_RATES.PLATFORM_COMMISSION
}

// Calculate total cost including minting fee
export const calculateTotalCost = (price: number, includeMintFee: boolean = true): number => {
    return includeMintFee ? price + COMMISSION_RATES.MINTING_FEE : price
}

// Calculate rarity score based on dream characteristics
export const calculateRarityScore = (
    description: string,
    emotionTags: string[],
    category: string
): { score: number; rarity: DreamRarity } => {
    let score = 0

    // Length of description (longer = more detailed = rarer)
    const wordCount = description.split(/\s+/).length
    if (wordCount > 500) score += 40
    else if (wordCount > 300) score += 30
    else if (wordCount > 150) score += 20
    else if (wordCount > 75) score += 10

    // Emotion diversity (more emotions = rarer)
    score += Math.min(emotionTags.length * 5, 25)

    // Category rarity bonuses
    const rareCategorites = ['Lucid', 'Prophetic', 'Spiritual']
    const epicCategories = ['Abstract', 'Surreal']

    if (rareCategorites.includes(category)) score += 15
    if (epicCategories.includes(category)) score += 10

    // Unique word density
    const uniqueWords = new Set(description.toLowerCase().split(/\s+/))
    const uniqueRatio = uniqueWords.size / wordCount
    if (uniqueRatio > 0.7) score += 15
    else if (uniqueRatio > 0.5) score += 10

    // Clamp score to 0-100
    score = Math.min(Math.max(score, 0), 100)

    // Determine rarity tier
    let rarity: DreamRarity
    if (score >= 80) rarity = 'legendary'
    else if (score >= 60) rarity = 'epic'
    else if (score >= 35) rarity = 'rare'
    else rarity = 'common'

    return { score, rarity }
}

// Suggest price based on rarity
export const suggestPrice = (rarity: DreamRarity, rarityScore: number): number => {
    const basePrice = COMMISSION_RATES.MINIMUM_PRICE

    switch (rarity) {
        case 'legendary':
            return Math.round((basePrice + (rarityScore * 1.5)) / 5) * 5 // Round to nearest $5
        case 'epic':
            return Math.round((basePrice + (rarityScore * 0.8)) / 5) * 5
        case 'rare':
            return Math.round((basePrice + (rarityScore * 0.4)) / 5) * 5
        default:
            return basePrice + 5
    }
}

// Format date relative
export const formatRelativeDate = (dateString: string): string => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffSecs = Math.floor(diffMs / 1000)
    const diffMins = Math.floor(diffSecs / 60)
    const diffHours = Math.floor(diffMins / 60)
    const diffDays = Math.floor(diffHours / 24)

    if (diffSecs < 60) return 'just now'
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`

    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
    })
}

// Truncate text with ellipsis
export const truncateText = (text: string, maxLength: number): string => {
    if (text.length <= maxLength) return text
    return text.slice(0, maxLength - 3) + '...'
}

// Generate slug from title
export const generateSlug = (title: string): string => {
    return title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
}

// Validate phone number (Ethiopian format)
export const validatePhoneET = (phone: string): boolean => {
    // Ethiopian phone numbers: +251 9X XXX XXXX
    const pattern = /^(\+251|251|0)?9\d{8}$/
    return pattern.test(phone.replace(/\s/g, ''))
}

// Format phone number to E.164
export const formatPhoneE164 = (phone: string): string => {
    const cleaned = phone.replace(/\D/g, '')
    if (cleaned.startsWith('251')) return `+${cleaned}`
    if (cleaned.startsWith('0')) return `+251${cleaned.slice(1)}`
    if (cleaned.startsWith('9')) return `+251${cleaned}`
    return `+${cleaned}`
}

// Class name merger utility
export const cn = (...classes: (string | undefined | null | false)[]): string => {
    return classes.filter(Boolean).join(' ')
}

// Debounce function
export const debounce = <T extends (...args: unknown[]) => unknown>(
    func: T,
    wait: number
): ((...args: Parameters<T>) => void) => {
    let timeout: NodeJS.Timeout | null = null

    return (...args: Parameters<T>) => {
        if (timeout) clearTimeout(timeout)
        timeout = setTimeout(() => func(...args), wait)
    }
}

// Generate random ID
export const generateId = (): string => {
    return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

// Format file size
export const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`
}

// Format duration (seconds to MM:SS)
export const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
}

// Check if browser supports WebXR
export const checkWebXRSupport = async (): Promise<boolean> => {
    if (typeof navigator === 'undefined') return false
    if (!('xr' in navigator)) return false

    try {
        // @ts-expect-error - WebXR types
        return await navigator.xr?.isSessionSupported('immersive-vr')
    } catch {
        return false
    }
}

// Ethiopian holidays for payout scheduling
export const getEthiopianHolidays = (year: number): Date[] => {
    // Major Ethiopian holidays (approximate Gregorian dates)
    return [
        new Date(year, 0, 7),   // Ethiopian Christmas
        new Date(year, 0, 19),  // Timkat
        new Date(year, 2, 2),   // Victory of Adwa
        new Date(year, 4, 1),   // May Day
        new Date(year, 4, 5),   // Patriots' Day
        new Date(year, 4, 28),  // Derg Downfall
        new Date(year, 8, 11),  // New Year
        new Date(year, 8, 27),  // Meskel
    ]
}
