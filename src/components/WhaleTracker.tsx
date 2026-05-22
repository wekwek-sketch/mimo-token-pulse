import { WhaleTransaction } from '../types/token';
import { formatNumber, formatPrice, shortenAddress, timeAgo } from '../lib/utils';
import { ArrowUpRight, ArrowDownLeft, ArrowRight, ExternalLink } from 'lucide-react';

interface WhaleTrackerProps {
  transactions: WhaleTransaction[];
}

export default function WhaleTracker({ transactions }: WhaleTrackerProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'buy': return <ArrowDownLeft size={14} className="text-green-400" />;
      case 'sell': return <ArrowUpRight size={14} className="text-red-400" />;
      default: return <ArrowRight size={14} className="text-blue-400" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'buy': return 'text-green-400 bg-green-400/10';
      case 'sell': return 'text-red-400 bg-red-400/10';
      default: return 'text-blue-400 bg-blue-400/10';
    }
  };

  return (
    <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold">Whale Transactions</h3>
        <span className="text-xs text-zinc-500">Last {transactions.length} transactions</span>
      </div>

      <div className="space-y-2 overflow-y-auto max-h-[400px]">
        {transactions.map(tx => (
          <div key={tx.hash} className="flex items-center gap-3 p-3 bg-zinc-800/30 rounded-lg hover:bg-zinc-800/50 transition-colors">
            {/* Type Badge */}
            <div className={'flex items-center justify-center w-8 h-8 rounded-lg ' + getTypeColor(tx.type)}>
              {getTypeIcon(tx.type)}
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium capitalize">{tx.type}</span>
                {tx.exchange && (
                  <span className="text-xs px-2 py-0.5 bg-zinc-700 rounded text-zinc-300">{tx.exchange}</span>
                )}
              </div>
              <div className="text-xs text-zinc-500 mt-0.5">
                {shortenAddress(tx.from)} → {shortenAddress(tx.to)}
              </div>
            </div>

            {/* Value */}
            <div className="text-right">
              <div className="text-sm font-medium">{formatNumber(tx.value)} MIMO</div>
              <div className="text-xs text-zinc-500">{formatPrice(tx.valueUsd)}</div>
            </div>

            {/* Time & Link */}
            <div className="flex flex-col items-end gap-1">
              <span className="text-xs text-zinc-500">{timeAgo(tx.timestamp)}</span>
              <a href={'https://etherscan.io/tx/' + tx.hash} target="_blank" rel="noopener noreferrer"
                className="text-zinc-400 hover:text-white">
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
