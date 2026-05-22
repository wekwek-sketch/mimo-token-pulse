import { TokenPrice } from '../types/token';
import { formatPrice, formatPercent, formatNumber } from '../lib/utils';
import { TrendingUp, TrendingDown, Activity, DollarSign, BarChart3, Clock } from 'lucide-react';

interface PriceCardProps {
  price: TokenPrice;
  lastUpdated: Date | null;
}

export default function PriceCard({ price, lastUpdated }: PriceCardProps) {
  const isPositive = price.priceChangePercentage24h >= 0;

  return (
    <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold">
            {price.symbol.slice(0, 2)}
          </div>
          <div>
            <h2 className="text-lg font-bold">{price.name}</h2>
            <span className="text-sm text-zinc-400">{price.symbol}</span>
          </div>
        </div>
        <div className="text-right">
          {lastUpdated && (
            <div className="flex items-center gap-1 text-xs text-zinc-500">
              <Clock size={12} />
              <span>{lastUpdated.toLocaleTimeString()}</span>
            </div>
          )}
        </div>
      </div>

      {/* Price */}
      <div className="mb-6">
        <div className="text-3xl font-bold mb-1">{formatPrice(price.currentPrice)}</div>
        <div className={'flex items-center gap-1 text-sm ' + (isPositive ? 'text-green-400' : 'text-red-400')}>
          {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          <span>{formatPercent(price.priceChangePercentage24h)} (24h)</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-zinc-800/50 rounded-lg p-3">
          <div className="flex items-center gap-1 text-xs text-zinc-400 mb-1">
            <DollarSign size={12} /> Market Cap
          </div>
          <div className="font-semibold">${formatNumber(price.marketCap)}</div>
        </div>
        <div className="bg-zinc-800/50 rounded-lg p-3">
          <div className="flex items-center gap-1 text-xs text-zinc-400 mb-1">
            <BarChart3 size={12} /> 24h Volume
          </div>
          <div className="font-semibold">${formatNumber(price.totalVolume)}</div>
        </div>
        <div className="bg-zinc-800/50 rounded-lg p-3">
          <div className="flex items-center gap-1 text-xs text-zinc-400 mb-1">
            <Activity size={12} /> 24h High/Low
          </div>
          <div className="text-sm">
            <span className="text-green-400">{formatPrice(price.high24h)}</span>
            <span className="text-zinc-500 mx-1">/</span>
            <span className="text-red-400">{formatPrice(price.low24h)}</span>
          </div>
        </div>
        <div className="bg-zinc-800/50 rounded-lg p-3">
          <div className="flex items-center gap-1 text-xs text-zinc-400 mb-1">
            <TrendingUp size={12} /> From ATH
          </div>
          <div className="text-red-400 font-semibold">{formatPercent(price.athChangePercentage)}</div>
        </div>
      </div>

      {/* Supply */}
      <div className="mt-4 pt-4 border-t border-zinc-800">
        <div className="flex justify-between text-sm">
          <span className="text-zinc-400">Circulating Supply</span>
          <span>{formatNumber(price.circulatingSupply)} {price.symbol}</span>
        </div>
        <div className="flex justify-between text-sm mt-1">
          <span className="text-zinc-400">Total Supply</span>
          <span>{formatNumber(price.totalSupply)} {price.symbol}</span>
        </div>
      </div>
    </div>
  );
}
