export interface TokenPrice {
  id: string;
  symbol: string;
  name: string;
  currentPrice: number;
  marketCap: number;
  totalVolume: number;
  priceChange24h: number;
  priceChangePercentage24h: number;
  priceChangePercentage7d: number;
  priceChangePercentage30d: number;
  high24h: number;
  low24h: number;
  circulatingSupply: number;
  totalSupply: number;
  maxSupply: number | null;
  ath: number;
  athChangePercentage: number;
  athDate: string;
  lastUpdated: string;
}

export interface PriceHistory {
  timestamp: number;
  price: number;
  volume: number;
  marketCap: number;
}

export interface HolderInfo {
  address: string;
  balance: number;
  percentage: number;
  label?: string;
}

export interface WhaleTransaction {
  hash: string;
  from: string;
  to: string;
  value: number;
  valueUsd: number;
  timestamp: number;
  type: 'buy' | 'sell' | 'transfer';
  exchange?: string;
}

export interface PriceAlert {
  id: string;
  targetPrice: number;
  direction: 'above' | 'below';
  active: boolean;
  createdAt: number;
  triggeredAt?: number;
}

export interface TokenStats {
  price: TokenPrice;
  priceHistory: PriceHistory[];
  topHolders: HolderInfo[];
  recentWhaleTxns: WhaleTransaction[];
}
