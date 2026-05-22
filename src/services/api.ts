import axios from 'axios';
import { TokenPrice, PriceHistory } from '../types/token';
import { mockTokenPrice, mockPriceHistory7d, mockPriceHistory30d, mockPriceHistory90d } from '../data/mockData';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'https://api.coingecko.com/api/v3';
const TOKEN_ID = import.meta.env.VITE_TOKEN_ID || 'mimo-token';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: { 'Accept': 'application/json' },
});

// Rate limit tracking
let lastRequestTime = 0;
const MIN_REQUEST_INTERVAL = 1500; // 1.5s between requests

async function rateLimitedFetch<T>(fn: () => Promise<T>): Promise<T> {
  const now = Date.now();
  const timeSinceLastRequest = now - lastRequestTime;
  if (timeSinceLastRequest < MIN_REQUEST_INTERVAL) {
    await new Promise(r => setTimeout(r, MIN_REQUEST_INTERVAL - timeSinceLastRequest));
  }
  lastRequestTime = Date.now();
  return fn();
}

export async function fetchTokenPrice(): Promise<TokenPrice> {
  try {
    return await rateLimitedFetch(async () => {
      const { data } = await api.get(`/coins/${TOKEN_ID}`, {
        params: {
          localization: false,
          tickers: false,
          community_data: false,
          developer_data: false,
        },
      });
      
      return {
        id: data.id,
        symbol: data.symbol.toUpperCase(),
        name: data.name,
        currentPrice: data.market_data.current_price.usd,
        marketCap: data.market_data.market_cap.usd,
        totalVolume: data.market_data.total_volume.usd,
        priceChange24h: data.market_data.price_change_24h,
        priceChangePercentage24h: data.market_data.price_change_percentage_24h,
        priceChangePercentage7d: data.market_data.price_change_percentage_7d,
        priceChangePercentage30d: data.market_data.price_change_percentage_30d,
        high24h: data.market_data.high_24h.usd,
        low24h: data.market_data.low_24h.usd,
        circulatingSupply: data.market_data.circulating_supply,
        totalSupply: data.market_data.total_supply,
        maxSupply: data.market_data.max_supply,
        ath: data.market_data.ath.usd,
        athChangePercentage: data.market_data.ath_change_percentage.usd,
        athDate: data.market_data.ath_date.usd,
        lastUpdated: data.last_updated,
      };
    });
  } catch (error) {
    console.warn('API unavailable, using mock data:', error);
    return mockTokenPrice;
  }
}

export async function fetchPriceHistory(days: number = 7): Promise<PriceHistory[]> {
  try {
    return await rateLimitedFetch(async () => {
      const { data } = await api.get(`/coins/${TOKEN_ID}/market_chart`, {
        params: { vs_currency: 'usd', days, interval: days > 30 ? 'daily' : 'hourly' },
      });
      
      return data.prices.map((p: [number, number], i: number) => ({
        timestamp: p[0],
        price: p[1],
        volume: data.total_volumes[i]?.[1] || 0,
        marketCap: data.market_caps[i]?.[1] || 0,
      }));
    });
  } catch (error) {
    console.warn('API unavailable, using mock data:', error);
    return days <= 7 ? mockPriceHistory7d : days <= 30 ? mockPriceHistory30d : mockPriceHistory90d;
  }
}

export async function searchTokens(query: string) {
  try {
    const { data } = await api.get('/search', { params: { query } });
    return data.coins.slice(0, 10);
  } catch {
    return [];
  }
}
