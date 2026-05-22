# MIMO Token Pulse

Real-time cryptocurrency token analytics dashboard for MIMO token. Track price movements, whale transactions, holder distribution, and set price alerts.

![MIMO Token Pulse](https://img.shields.io/badge/MIMO-Token_Pulse-purple?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646cff?style=for-the-badge&logo=vite)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue?style=for-the-badge&logo=typescript)

## Features

- **Real-time Price Tracking** — Live price updates with 24h change, high/low
- **Interactive Charts** — Price and volume charts with 7d/30d/90d timeframes
- **Whale Transaction Monitor** — Track large buys, sells, and transfers
- **Holder Distribution** — Visual breakdown of top token holders
- **Price Alerts** — Set custom alerts for price targets (above/below)
- **Market Statistics** — Market cap, volume, supply info, ATH tracking
- **Auto-refresh** — Configurable refresh interval (default: 30s)
- **Responsive Design** — Optimized for desktop and mobile

## Tech Stack

- **Framework:** React 18 + Vite 5
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Charts:** Recharts
- **HTTP Client:** Axios
- **Icons:** Lucide React

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm or yarn

### Installation

```bash
git clone https://github.com/yourusername/mimo-token-pulse.git
cd mimo-token-pulse
npm install
```

### Environment Setup

```bash
cp .env.example .env.local
```

Configure your environment:

```env
VITE_API_BASE_URL=https://api.coingecko.com/api/v3
VITE_TOKEN_ID=mimo-token
VITE_TOKEN_CONTRACT=0x...
```

### Development

```bash
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser.

### Production Build

```bash
npm run build
npm run preview
```

## API Integration

### CoinGecko API (Default)

The application uses CoinGecko's free API for price data. Rate limits apply:

- **Free tier:** 10-30 calls/minute
- **Demo API key:** 30 calls/minute
- **Pro API key:** 500+ calls/minute

Get your API key at [coingecko.com/en/api](https://www.coingecko.com/en/api)

### Custom API

You can configure a custom API endpoint via `VITE_API_BASE_URL`. The API service layer expects CoinGecko-compatible response format.

### Data Sources

- **Price & Market Data:** CoinGecko API
- **Whale Transactions:** Etherscan API (mock data by default)
- **Holder Distribution:** Dune Analytics (mock data by default)

## Project Structure

```
src/
├── components/
│   ├── HolderDistribution.tsx  # Pie chart + holder list
│   ├── PriceAlerts.tsx         # Alert management
│   ├── PriceCard.tsx           # Main price display
│   ├── PriceChart.tsx          # Area chart (price/volume)
│   └── WhaleTracker.tsx        # Transaction feed
├── data/
│   └── mockData.ts             # Realistic mock data
├── hooks/
│   └── useTokenData.ts         # Custom React hooks
├── lib/
│   └── utils.ts                # Formatting utilities
├── services/
│   └── api.ts                  # API service with rate limiting
├── types/
│   └── token.ts                # TypeScript interfaces
├── App.tsx                     # Main dashboard layout
├── main.tsx                    # Entry point
└── index.css                   # Global styles
```

## Mock Data Mode

When the CoinGecko API is unavailable (rate limited, network error), the application automatically falls back to realistic mock data. This ensures the UI is always functional for development and demonstration.

## Deployment

### Vercel

```bash
npm run build
vercel --prod
```

### Netlify

```bash
npm run build
netlify deploy --prod --dir=dist
```

### Docker

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/whale-alerts`)
3. Commit your changes (`git commit -m 'Add whale alert notifications'`)
4. Push to the branch (`git push origin feature/whale-alerts`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Disclaimer

This application is for informational purposes only. It does not provide financial advice. Always do your own research before making investment decisions.
