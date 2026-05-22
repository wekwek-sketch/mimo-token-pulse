import { TokenPrice, PriceHistory, HolderInfo, WhaleTransaction } from '../types/token';

export const mockTokenPrice: TokenPrice = {
  id: 'mimo-token',
  symbol: 'MIMO',
  name: 'Mimo Token',
  currentPrice: 0.04287,
  marketCap: 42870000,
  totalVolume: 3284521,
  priceChange24h: 0.00234,
  priceChangePercentage24h: 5.78,
  priceChangePercentage7d: -2.34,
  priceChangePercentage30d: 18.92,
  high24h: 0.04412,
  low24h: 0.03982,
  circulatingSupply: 1000000000,
  totalSupply: 1000000000,
  maxSupply: null,
  ath: 0.125,
  athChangePercentage: -65.7,
  athDate: '2024-03-14T08:32:00.000Z',
  lastUpdated: new Date().toISOString(),
};

function generatePriceHistory(days: number): PriceHistory[] {
  const history: PriceHistory[] = [];
  const now = Date.now();
  let price = 0.025;
  
  for (let i = days; i >= 0; i--) {
    const timestamp = now - i * 86400000;
    const change = (Math.random() - 0.48) * 0.003;
    price = Math.max(0.015, Math.min(0.06, price + change));
    const volume = 1500000 + Math.random() * 4000000;
    const marketCap = price * 1000000000;
    
    history.push({ timestamp, price, volume, marketCap });
  }
  return history;
}

export const mockPriceHistory7d = generatePriceHistory(7);
export const mockPriceHistory30d = generatePriceHistory(30);
export const mockPriceHistory90d = generatePriceHistory(90);

export const mockTopHolders: HolderInfo[] = [
  { address: '0x1234...5678', balance: 150000000, percentage: 15.0, label: 'Treasury' },
  { address: '0xabcd...ef01', balance: 85000000, percentage: 8.5, label: 'Team Vesting' },
  { address: '0x2468...1357', balance: 52000000, percentage: 5.2, label: 'Binance' },
  { address: '0x9876...5432', balance: 38000000, percentage: 3.8, label: 'Uniswap V3 Pool' },
  { address: '0xface...cafe', balance: 28500000, percentage: 2.85 },
  { address: '0xdead...beef', balance: 22000000, percentage: 2.2 },
  { address: '0x1111...2222', balance: 18700000, percentage: 1.87 },
  { address: '0x3333...4444', balance: 15200000, percentage: 1.52 },
  { address: '0x5555...6666', balance: 12800000, percentage: 1.28 },
  { address: '0x7775...8888', balance: 10500000, percentage: 1.05 },
];

const exchanges = ['Binance', 'Coinbase', 'Uniswap', 'SushiSwap', 'OKX'];
const wallets = [
  '0x1234...5678', '0xabcd...ef01', '0x2468...1357',
  '0x9876...5432', '0xface...cafe', '0xdead...beef',
];

export function generateWhaleTransactions(count: number): WhaleTransaction[] {
  const txns: WhaleTransaction[] = [];
  const now = Date.now();
  
  for (let i = 0; i < count; i++) {
    const type = (['buy', 'sell', 'transfer'] as const)[Math.floor(Math.random() * 3)];
    const value = 500000 + Math.random() * 5000000;
    const price = 0.04 + (Math.random() - 0.5) * 0.005;
    
    txns.push({
      hash: '0x' + Array.from({ length: 64 }, () => '0123456789abcdef'[Math.floor(Math.random() * 16)]).join(''),
      from: type === 'buy' ? exchanges[Math.floor(Math.random() * exchanges.length)] : wallets[Math.floor(Math.random() * wallets.length)],
      to: type === 'sell' ? exchanges[Math.floor(Math.random() * exchanges.length)] : wallets[Math.floor(Math.random() * wallets.length)],
      value,
      valueUsd: value * price,
      timestamp: now - i * (300000 + Math.random() * 3600000),
      type,
      exchange: type !== 'transfer' ? exchanges[Math.floor(Math.random() * exchanges.length)] : undefined,
    });
  }
  return txns;
}
