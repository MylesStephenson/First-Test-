'use client';

import { useEffect, useState } from 'react';
import StablecoinCard from '@/components/StablecoinCard';
import { StablecoinData } from '@/types/stablecoin';

export default function Home() {
  const [stablecoins, setStablecoins] = useState<StablecoinData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchStablecoins = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/stablecoins');
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();
      setStablecoins(data);
      setLastUpdated(new Date());
      setError(null);
    } catch (err) {
      setError('Failed to load stablecoin data. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStablecoins();

    // Refresh data every 60 seconds
    const interval = setInterval(fetchStablecoins, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            💰 Myles's Stablecoin Dashboard
          </h1>
          <p className="text-gray-400">
            Real-time market data for major stablecoins
          </p>
          {lastUpdated && (
            <p className="text-gray-500 text-sm mt-2">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </p>
          )}
        </header>

        {loading && stablecoins.length === 0 ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
              <p className="text-gray-400">Loading stablecoin data...</p>
            </div>
          </div>
        ) : error ? (
          <div className="bg-red-900/20 border border-red-500 rounded-lg p-6 text-center">
            <p className="text-red-400">{error}</p>
            <button
              onClick={fetchStablecoins}
              className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {stablecoins.map((coin) => (
                <StablecoinCard key={coin.id} coin={coin} />
              ))}
            </div>

            <div className="bg-gray-800/50 rounded-lg p-6 mt-8">
              <h2 className="text-xl font-bold text-white mb-4">About Stablecoins</h2>
              <div className="text-gray-300 space-y-2 text-sm">
                <p>
                  Stablecoins are cryptocurrencies designed to maintain a stable value,
                  typically pegged to fiat currencies like the US Dollar.
                </p>
                <p>
                  This dashboard tracks the top stablecoins by market capitalization,
                  providing real-time price data, market metrics, and 24-hour changes.
                </p>
                <p className="text-gray-500 text-xs mt-4">
                  Data provided by CoinGecko API • Updates every 60 seconds
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
