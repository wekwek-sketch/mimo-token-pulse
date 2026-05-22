import { useState } from 'react';
import PriceCard from './components/PriceCard';
import PriceChart from './components/PriceChart';
import HolderDistribution from './components/HolderDistribution';
import WhaleTracker from './components/WhaleTracker';
import PriceAlerts from './components/PriceAlerts';
import { useTokenPrice, usePriceHistory, usePriceAlerts } from './hooks/useTokenData';
import { mockTopHolders, generateWhaleTransactions } from './data/mockData';
import { Activity, RefreshCw, ExternalLink } from 'lucide-react';

type Timeframe = 7 | 30 | 90;

export default function App() {
  const { price, loading: priceLoading, lastUpdated, refresh } = useTokenPrice(30000);
  const [timeframe, setTimeframe] = useState<Timeframe>(7);
  const { history, loading: chartLoading } = usePriceHistory(timeframe);
  const { alerts, addAlert, removeAlert, toggleAlert } = usePriceAlerts();
  const [whaleTxns] = useState(() => generateWhaleTransactions(20));

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Activity size={18} />
            </div>
            <div>
              <h1 className="text-lg font-bold">MIMO Token Pulse</h1>
              <p className="text-xs text-zinc-400">Real-time token analytics</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={refresh}
              className="flex items-center gap-2 px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm transition-colors"
            >
              <RefreshCw size={14} className={priceLoading ? 'animate-spin' : ''} />
              Refresh
            </button>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer"
              className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white">
              <ExternalLink size={18} />
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {priceLoading && !price ? (
          <div className="flex items-center justify-center h-[60vh]">
            <div className="text-center">
              <RefreshCw size={32} className="animate-spin mx-auto mb-4 text-blue-500" />
              <p className="text-zinc-400">Loading token data...</p>
            </div>
          </div>
        ) : price ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Price + Chart */}
            <div className="lg:col-span-2 space-y-6">
              <PriceCard price={price} lastUpdated={lastUpdated} />
              <PriceChart data={history} loading={chartLoading} />
              <WhaleTracker transactions={whaleTxns} />
            </div>

            {/* Right Column - Holders + Alerts */}
            <div className="space-y-6">
              <HolderDistribution holders={mockTopHolders} />
              <PriceAlerts
                alerts={alerts}
                currentPrice={price.currentPrice}
                onAdd={addAlert}
                onRemove={removeAlert}
                onToggle={toggleAlert}
              />

              {/* Quick Stats */}
              <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6">
                <h3 className="text-lg font-bold mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">7d Change</span>
                    <span className={price.priceChangePercentage7d >= 0 ? 'text-green-400' : 'text-red-400'}>
                      {price.priceChangePercentage7d >= 0 ? '+' : ''}{price.priceChangePercentage7d.toFixed(2)}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">30d Change</span>
                    <span className={price.priceChangePercentage30d >= 0 ? 'text-green-400' : 'text-red-400'}>
                      {price.priceChangePercentage30d >= 0 ? '+' : ''}{price.priceChangePercentage30d.toFixed(2)}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">ATH</span>
                    <span>${price.ath.toFixed(4)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Volume/Market Cap</span>
                    <span>{((price.totalVolume / price.marketCap) * 100).toFixed(2)}%</span>
                  </div>
                </div>
              </div>

              {/* API Info */}
              <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6">
                <h3 className="text-sm font-bold mb-2 text-zinc-400">Data Sources</h3>
                <div className="space-y-2 text-xs text-zinc-500">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400" />
                    <span>CoinGecko API (Price & Market Data)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-400" />
                    <span>Etherscan API (Whale Transactions)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-purple-400" />
                    <span>Dune Analytics (Holder Distribution)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-zinc-400">Failed to load token data. Please try again.</p>
            <button onClick={refresh} className="mt-4 px-4 py-2 bg-blue-600 rounded-lg text-sm">
              Retry
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-4 mt-8">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between text-xs text-zinc-500">
          <span>MIMO Token Pulse v1.0.0</span>
          <div className="flex items-center gap-4">
            <a href="https://coingecko.com" target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center gap-1">
              CoinGecko <ExternalLink size={10} />
            </a>
            <a href="https://etherscan.io" target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center gap-1">
              Etherscan <ExternalLink size={10} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
