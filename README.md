# 💰 Stablecoin Dashboard

A real-time dashboard for tracking major stablecoins using the CoinGecko API. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Real-time Data**: Live pricing and market data for top stablecoins
- **Auto-refresh**: Dashboard updates every 60 seconds
- **Responsive Design**: Works seamlessly on desktop and mobile
- **No API Key Required**: Uses CoinGecko's free public API
- **Dark Mode**: Beautiful dark theme optimized for viewing market data

## Tracked Stablecoins

- USDT (Tether)
- USDC (USD Coin)
- DAI
- BUSD (Binance USD)
- TUSD (TrueUSD)
- FDUSD (First Digital USD)

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **API**: CoinGecko API (free tier)
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone this repository:
```bash
git clone <your-repo-url>
cd First-Test-
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Building for Production

```bash
npm run build
npm start
```

## Deploying to Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. For production deployment:
```bash
vercel --prod
```

### Option 2: Deploy via Vercel Dashboard

1. Push your code to GitHub

2. Go to [vercel.com](https://vercel.com)

3. Click "New Project"

4. Import your GitHub repository

5. Vercel will auto-detect Next.js and configure everything

6. Click "Deploy"

That's it! Your dashboard will be live in minutes.

### Option 3: Deploy Button

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/YOUR_REPO)

## Project Structure

```
/
├── app/
│   ├── api/
│   │   └── stablecoins/
│   │       └── route.ts       # API endpoint for fetching stablecoin data
│   ├── globals.css            # Global styles with Tailwind
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Main dashboard page
├── components/
│   └── StablecoinCard.tsx     # Card component for each stablecoin
├── types/
│   └── stablecoin.ts          # TypeScript interfaces
├── public/                     # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## API Endpoints

### GET /api/stablecoins

Fetches current market data for all tracked stablecoins.

**Response:**
```json
[
  {
    "id": "tether",
    "symbol": "usdt",
    "name": "Tether",
    "current_price": 1.00,
    "market_cap": 96000000000,
    "price_change_percentage_24h": 0.01,
    ...
  }
]
```

## Customization

### Adding More Stablecoins

Edit `app/api/stablecoins/route.ts` and add CoinGecko IDs to the array:

```typescript
const STABLECOIN_IDS = [
  'tether',
  'usd-coin',
  'dai',
  'your-stablecoin-id', // Add here
];
```

Find stablecoin IDs at [CoinGecko](https://www.coingecko.com/).

### Changing Refresh Interval

Edit `app/page.tsx`:

```typescript
// Change from 60000 (60 seconds) to your preferred interval
const interval = setInterval(fetchStablecoins, 30000); // 30 seconds
```

### Customizing Colors

Edit `app/globals.css` or `tailwind.config.ts` to customize the color scheme.

## Rate Limits

CoinGecko's free API has the following limits:
- 10-30 calls/minute
- No API key required for public endpoints
- Data updates every ~60 seconds

This dashboard is configured to respect these limits with 60-second refresh intervals.

## Troubleshooting

### Images not loading

Make sure Next.js is configured to allow CoinGecko images. The default config should work, but if you have issues, add to `next.config.js`:

```javascript
images: {
  domains: ['assets.coingecko.com'],
}
```

### API errors

If you see API errors, check:
1. Internet connection
2. CoinGecko API status
3. Rate limits (refresh less frequently)

## License

MIT

## Contributing

Pull requests are welcome! Feel free to submit issues or suggestions.

## Acknowledgments

- Market data provided by [CoinGecko](https://www.coingecko.com/)
- Built with [Next.js](https://nextjs.org/)
- Deployed on [Vercel](https://vercel.com)
