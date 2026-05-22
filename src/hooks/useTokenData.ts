import { useState, useEffect, useCallback } from 'react';
import { TokenPrice, PriceHistory } from '../types/token';
import { fetchTokenPrice, fetchPriceHistory } from '../services/api';

export function useTokenPrice(refreshInterval = 30000) {
  const [price, setPrice] = useState<TokenPrice | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      const data = await fetchTokenPrice();
      setPrice(data);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch price');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const interval = setInterval(load, refreshInterval);
    return () => clearInterval(interval);
  }, [load, refreshInterval]);

  return { price, loading, error, lastUpdated, refresh: load };
}

export function usePriceHistory(days: number = 7) {
  const [history, setHistory] = useState<PriceHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    
    fetchPriceHistory(days).then(data => {
      if (!cancelled) {
        setHistory(data);
        setLoading(false);
      }
    });

    return () => { cancelled = true; };
  }, [days]);

  return { history, loading };
}

export function usePriceAlerts() {
  const [alerts, setAlerts] = useState<any[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('mimo-alerts') || '[]');
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('mimo-alerts', JSON.stringify(alerts));
  }, [alerts]);

  const addAlert = (targetPrice: number, direction: 'above' | 'below') => {
    setAlerts((prev: any[]) => [...prev, {
      id: Date.now().toString(36),
      targetPrice,
      direction,
      active: true,
      createdAt: Date.now(),
    }]);
  };

  const removeAlert = (id: string) => {
    setAlerts((prev: any[]) => prev.filter((a: any) => a.id !== id));
  };

  const toggleAlert = (id: string) => {
    setAlerts((prev: any[]) => prev.map((a: any) => 
      a.id === id ? { ...a, active: !a.active } : a
    ));
  };

  return { alerts, addAlert, removeAlert, toggleAlert };
}
