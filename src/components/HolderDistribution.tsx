import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { HolderInfo } from '../types/token';
import { formatNumber, shortenAddress } from '../lib/utils';

interface HolderDistributionProps {
  holders: HolderInfo[];
}

const COLORS = ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#6366f1', '#14b8a6', '#f97316'];

export default function HolderDistribution({ holders }: HolderDistributionProps) {
  const chartData = holders.map((h, i) => ({
    name: h.label || shortenAddress(h.address),
    value: h.percentage,
    balance: h.balance,
    color: COLORS[i % COLORS.length],
  }));

  const otherPercentage = 100 - holders.reduce((sum, h) => sum + h.percentage, 0);

  return (
    <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6">
      <h3 className="text-lg font-bold mb-4">Top Holders</h3>
      
      <div className="flex gap-6">
        {/* Chart */}
        <div className="w-48 h-48 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={[...chartData, { name: 'Others', value: otherPercentage, balance: 0, color: '#52525b' }]}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {[...chartData, { color: '#52525b' }].map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#18181b', border: '1px solid #3f3f46', borderRadius: '8px' }}
                formatter={(value: any) => [Number(value).toFixed(2) + '%', 'Share']}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* List */}
        <div className="flex-1 space-y-2 overflow-y-auto max-h-[300px]">
          {holders.map((holder, i) => (
            <div key={holder.address} className="flex items-center justify-between py-1.5 border-b border-zinc-800 last:border-0">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                <div>
                  <span className="text-sm font-medium">{holder.label || shortenAddress(holder.address)}</span>
                  <span className="text-xs text-zinc-500 ml-2">{shortenAddress(holder.address)}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm">{holder.percentage.toFixed(2)}%</div>
                <div className="text-xs text-zinc-500">{formatNumber(holder.balance)} MIMO</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
