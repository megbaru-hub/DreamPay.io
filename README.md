# 🌙 DreamPay.io

> **World's First Dream Sharing Marketplace**

Turn your dreams into immersive cinematic experiences and VR worlds. Sell your dream descriptions, and our AI transforms them into stunning videos and interactive 3D scenes that buyers can explore.

![DreamPay Banner](./public/banner.png)

## ✨ Features

### For Dream Sellers
- 📝 **Easy Submission** - Write or voice-record your dream descriptions
- 🤖 **AI Generation** - ComfyUI transforms descriptions into video + 3D scenes
- 💰 **88% Earnings** - Keep the majority of every sale
- 📊 **Analytics Dashboard** - Track views, sales, and earnings
- 💳 **Multiple Payouts** - Telebirr, Stripe, or Solana

### For Dream Buyers
- 🎬 **HD/4K Videos** - Cinematic dream experiences
- 🥽 **Browser VR** - Enter dreams in immersive 3D (no headset needed)
- 🔄 **Remix Tool** - Customize purchased dreams
- 💎 **Rarity System** - Collect rare and legendary dreams

### Platform Features
- 🛡️ **AI Moderation** - Automatic content safety checks
- ⚡ **Real-time Processing** - Fast AI generation pipeline
- 🌍 **Global Payments** - Stripe + Solana Pay
- 📱 **Responsive Design** - Works on all devices

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account (free tier works)
- Stripe account
- ComfyUI instance (for AI generation)

### Installation

```bash
# Clone the repository
git clone https://github.com/megb/dreampay-io.git
cd dreampay-io

# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local

# Edit .env.local with your credentials
nano .env.local

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# ComfyUI
COMFYUI_API_URL=http://localhost:8188

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 📁 Project Structure

```
DreamPay.io/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/                # API routes
│   │   │   ├── dreams/         # Dream CRUD
│   │   │   ├── checkout/       # Stripe checkout
│   │   │   ├── webhooks/       # Payment webhooks
│   │   │   └── process/        # AI processing
│   │   ├── admin/              # Admin dashboard
│   │   ├── dashboard/          # User dashboard
│   │   ├── dream/[id]/         # Dream detail page
│   │   ├── explore/            # Browse dreams
│   │   ├── sell/               # Submit dream
│   │   └── login/              # Authentication
│   ├── components/             # React components
│   │   ├── layout/             # Navbar, Footer
│   │   └── WebXRViewer.tsx     # 3D VR viewer
│   ├── context/                # React contexts
│   │   ├── AuthContext.tsx     # Authentication
│   │   └── ToastContext.tsx    # Notifications
│   ├── lib/                    # Utilities
│   │   ├── supabase.ts         # Database client
│   │   ├── comfyui.ts          # AI integration
│   │   └── utils.ts            # Helper functions
│   └── types/                  # TypeScript types
├── supabase/                   # Database setup
│   ├── schema.sql              # Tables & RLS
│   └── storage-policies.sql    # Storage buckets
├── public/                     # Static assets
└── package.json
```

## 🗄️ Database Setup

1. Create a new Supabase project
2. Run the schema SQL:
   ```bash
   # In Supabase SQL Editor, run:
   supabase/schema.sql
   supabase/storage-policies.sql
   ```
3. Create storage buckets:
   - `dream-videos`
   - `dream-thumbnails`
   - `dream-scenes`
   - `voice-recordings`
   - `user-avatars`

## 🎨 Tech Stack

| Category | Technology |
|----------|------------|
| Frontend | Next.js 14, React, TypeScript |
| Styling | Tailwind CSS, Framer Motion |
| 3D/VR | Three.js, A-Frame (WebXR) |
| Backend | Next.js API Routes |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth (Phone OTP) |
| Payments | Stripe, Solana Pay |
| AI | ComfyUI, HuggingFace |
| Hosting | Vercel (frontend), Railway (AI server) |

## 💰 Revenue Model

| Fee Type | Amount | Recipient |
|----------|--------|-----------|
| Platform Commission | 12% | Platform |
| Minting Fee | $3 flat | Platform |
| 4K Upgrade | $10 | Platform |
| Multi-user Session | $5 | 50/50 split |
| Dream Remix | $15 | Platform |
| Commercial License | 20% | Platform |

Sellers keep **88%** of every sale!

## 🔧 Development

```bash
# Run development server
npm run dev

# Type checking
npm run lint

# Build for production
npm run build

# Start production server
npm start
```

## 📦 Deployment

### Vercel (Frontend)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Railway/Render (ComfyUI Server)

See [ComfyUI Setup Guide](./docs/comfyui-setup.md)

## 🛣️ Roadmap

- [x] Core marketplace functionality
- [x] User authentication (Phone OTP)
- [x] Dream submission & listing
- [x] Payment processing (Stripe)
- [x] Admin moderation dashboard
- [x] 3D VR viewer (Three.js)
- [ ] Solana Pay integration
- [ ] Multi-user VR sessions
- [ ] Mobile app (React Native)
- [ ] Dream remix editor
- [ ] AI voice-to-text transcription
- [ ] Social features (follow, comments)

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](./CONTRIBUTING.md).

## 📄 License

This project is licensed under the MIT License - see [LICENSE](./LICENSE) file.

## 👨‍💻 Author

**Megb** - Addis Ababa, Ethiopia 🇪🇹

- GitHub: [@megb](https://github.com/megb)
- Twitter: [@dreampay_io](https://twitter.com/dreampay_io)

---

<p align="center">
  Made with 💜 in Ethiopia
</p>
