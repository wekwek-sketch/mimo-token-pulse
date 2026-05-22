import { useState } from 'react';
import { PriceAlert } from '../types/token';
import { formatPrice } from '../lib/utils';
import { Bell, BellOff, Trash2, Plus } from 'lucide-react';

interface PriceAlertsProps {
  alerts: PriceAlert[];
  currentPrice: number;
  onAdd: (targetPrice: number, direction: 'above' | 'below') => void;
  onRemove: (id: string) => void;
  onToggle: (id: string) => void;
}

export default function PriceAlerts({ alerts, currentPrice, onAdd, onRemove, onToggle }: PriceAlertsProps) {
  const [targetPrice, setTargetPrice] = useState('');
  const [direction, setDirection] = useState<'above' | 'below'>('above');

  const handleAdd = () => {
    const price = parseFloat(targetPrice);
    if (!isNaN(price) && price > 0) {
      onAdd(price, direction);
      setTargetPrice('');
    }
  };

  return (
    <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6">
      <h3 className="text-lg font-bold mb-4">Price Alerts</h3>

      {/* Add Alert */}
      <div className="flex gap-2 mb-4">
        <select
          value={direction}
          onChange={e => setDirection(e.target.value as 'above' | 'below')}
          className="bg-zinc-800 text-white rounded-lg px-3 py-2 text-sm border border-zinc-700 focus:outline-none focus:border-blue-500"
        >
          <option value="above">Above</option>
          <option value="below">Below</option>
        </select>
        <input
          type="number"
          value={targetPrice}
          onChange={e => setTargetPrice(e.target.value)}
          placeholder="Target price (USD)"
          step="0.0001"
          className="flex-1 bg-zinc-800 text-white rounded-lg px-3 py-2 text-sm border border-zinc-700 focus:outline-none focus:border-blue-500 placeholder-zinc-500"
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
        />
        <button
          onClick={handleAdd}
          disabled={!targetPrice}
          className="flex items-center gap-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-700 disabled:text-zinc-500 text-white rounded-lg text-sm transition-colors"
        >
          <Plus size={16} /> Add
        </button>
      </div>

      {/* Current Price */}
      <div className="text-sm text-zinc-400 mb-3">
        Current price: <span className="text-white font-medium">{formatPrice(currentPrice)}</span>
      </div>

      {/* Alert List */}
      <div className="space-y-2">
        {alerts.length === 0 ? (
          <div className="text-center py-4 text-zinc-500 text-sm">No alerts set</div>
        ) : (
          alerts.map(alert => (
            <div
              key={alert.id}
              className={'flex items-center justify-between p-3 rounded-lg transition-colors ' +
                (alert.active ? 'bg-zinc-800/50' : 'bg-zinc-800/20 opacity-50')}
            >
              <div className="flex items-center gap-3">
                <button onClick={() => onToggle(alert.id)} className="text-zinc-400 hover:text-white">
                  {alert.active ? <Bell size={16} className="text-blue-400" /> : <BellOff size={16} />}
                </button>
                <div>
                  <span className="text-sm">
                    Notify when price goes{' '}
                    <span className={alert.direction === 'above' ? 'text-green-400' : 'text-red-400'}>
                      {alert.direction}
                    </span>
                  </span>
                  <div className="text-sm font-medium">{formatPrice(alert.targetPrice)}</div>
                </div>
              </div>
              <button onClick={() => onRemove(alert.id)} className="text-zinc-400 hover:text-red-400">
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
