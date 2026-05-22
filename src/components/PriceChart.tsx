import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PriceHistory } from '../types/token';
import { formatPrice, formatNumber } from '../lib/utils';

interface PriceChartProps {
  data: PriceHistory[];
  loading: boolean;
}

type Timeframe = '7d' | '30d' | '90d';

export default function PriceChart({ data, loading }: PriceChartProps) {
  const [timeframe, setTimeframe] = useState<Timeframe>('7d');
  const [chartType, setChartType] = useState<'price' | 'volume'>('price');

  const timeframes: Timeframe[] = ['7d', '30d', '90d'];

  const filteredData = data.slice(
    timeframe === '7d' ? -168 : timeframe === '30d' ? -720 : -2160
  );

  const chartData = filteredData.map(d => ({
    date: new Date(d.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    price: d.price,
    volume: d.volume,
    marketCap: d.marketCap,
  }));

  if (loading) {
    return (
      <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6 h-[400px] flex items-center justify-center">
        <div className="animate-pulse text-zinc-400">Loading chart data...</div>
      </div>
    );
  }

  return (
    <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6">
      {/* Controls */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold">Price Chart</h3>
        <div className="flex gap-2">
          <div className="flex bg-zinc-800 rounded-lg p-1">
            {(['price', 'volume'] as const).map(type => (
              <button
                key={type}
                onClick={() => setChartType(type)}
                className={'px-3 py-1 rounded text-sm transition-colors ' +
                  (chartType === type ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:text-white')}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
          <div className="flex bg-zinc-800 rounded-lg p-1">
            {timeframes.map(tf => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={'px-3 py-1 rounded text-sm transition-colors ' +
                  (timeframe === tf ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:text-white')}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
          <XAxis dataKey="date" stroke="#71717a" fontSize={12} />
          <YAxis
            stroke="#71717a"
            fontSize={12}
            tickFormatter={v => chartType === 'price' ? formatPrice(v) : formatNumber(v)}
          />
          <Tooltip
            contentStyle={{ background: '#18181b', border: '1px solid #3f3f46', borderRadius: '8px' }}
            formatter={(value: any) => [
              chartType === 'price' ? formatPrice(Number(value)) : '$' + formatNumber(Number(value)),
              chartType === 'price' ? 'Price' : 'Volume'
            ]}
          />
          <Area
            type="monotone"
            dataKey={chartType === 'price' ? 'price' : 'volume'}
            stroke={chartType === 'price' ? '#3b82f6' : '#8b5cf6'}
            fillOpacity={1}
            fill={chartType === 'price' ? 'url(#colorPrice)' : 'url(#colorVolume)'}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
