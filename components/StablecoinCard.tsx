import { StablecoinData } from '@/types/stablecoin';
import Image from 'next/image';

interface StablecoinCardProps {
  coin: StablecoinData;
}

export default function StablecoinCard({ coin }: StablecoinCardProps) {
  const priceChange = coin.price_change_percentage_24h;
  const isPositive = priceChange >= 0;

  const formatNumber = (num: number) => {
    if (num >= 1e9) {
      return `$${(num / 1e9).toFixed(2)}B`;
    }
    if (num >= 1e6) {
      return `$${(num / 1e6).toFixed(2)}M`;
    }
    return `$${num.toLocaleString()}`;
  };

  const formatPrice = (price: number) => {
    return `$${price.toFixed(4)}`;
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Image
            src={coin.image}
            alt={coin.name}
            width={40}
            height={40}
            className="rounded-full"
          />
          <div>
            <h3 className="text-lg font-bold text-white">{coin.name}</h3>
            <p className="text-gray-400 text-sm uppercase">{coin.symbol}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-white">{formatPrice(coin.current_price)}</p>
          <p className={`text-sm font-medium ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {isPositive ? '+' : ''}{priceChange.toFixed(3)}%
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-700">
        <div>
          <p className="text-gray-400 text-xs mb-1">Market Cap</p>
          <p className="text-white font-semibold">{formatNumber(coin.market_cap)}</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs mb-1">24h Volume</p>
          <p className="text-white font-semibold">{formatNumber(coin.total_volume)}</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs mb-1">Circulating Supply</p>
          <p className="text-white font-semibold">{formatNumber(coin.circulating_supply)}</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs mb-1">Rank</p>
          <p className="text-white font-semibold">#{coin.market_cap_rank}</p>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-700">
        <div className="flex justify-between text-xs">
          <div>
            <p className="text-gray-400 mb-1">All-Time High</p>
            <p className="text-white font-medium">{formatPrice(coin.ath)}</p>
          </div>
          <div className="text-right">
            <p className="text-gray-400 mb-1">All-Time Low</p>
            <p className="text-white font-medium">{formatPrice(coin.atl)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
