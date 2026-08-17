import { TrendingUp, TrendingDown } from 'lucide-react';

const coins = [
  { t: 'BTC', n: 'Bitcoin', p: '$67,234.18', c: '+2.41%', up: true },
  { t: 'ETH', n: 'Ethereum', p: '$3,512.09', c: '+1.82%', up: true },
  { t: 'SOL', n: 'Solana', p: '$156.32', c: '+4.17%', up: true },
  { t: 'XRP', n: 'XRP', p: '$0.5842', c: '-0.63%', up: false },
  { t: 'ADA', n: 'Cardano', p: '$0.4521', c: '+0.94%', up: true },
  { t: 'DOGE', n: 'Dogecoin', p: '$0.1638', c: '+3.21%', up: true },
  { t: 'AVAX', n: 'Avalanche', p: '$38.42', c: '-1.28%', up: false },
  { t: 'LINK', n: 'Chainlink', p: '$17.86', c: '+2.09%', up: true },
  { t: 'POL', n: 'Polygon', p: '$0.6234', c: '+0.47%', up: true },
  { t: 'DOT', n: 'Polkadot', p: '$7.21', c: '-0.85%', up: false },
];

function TickerItem({ coin }) {
  const Arrow = coin.up ? TrendingUp : TrendingDown;
  return (
    <div className="flex shrink-0 items-center gap-2.5 text-sm" aria-label={`${coin.n} ${coin.p} ${coin.c}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-primary/60" />
      <span className="font-semibold">{coin.t}</span>
      <span className="hidden text-muted sm:inline">{coin.n}</span>
      <span className="font-medium tabular-nums text-white/80">{coin.p}</span>
      <span className={`inline-flex items-center gap-1 font-medium tabular-nums ${coin.up ? 'text-success' : 'text-danger'}`}>
        <Arrow className="h-3.5 w-3.5" />
        {coin.c}
      </span>
    </div>
  );
}

export default function MarketTicker() {
  return (
    <section id="markets" aria-label="Live market prices" className="relative border-y border-white/5 bg-white/[0.015] py-5">
      {/* Marquee — two identical copies for a seamless loop */}
      <div className="ticker-mask flex overflow-hidden">
        <div className="flex w-max shrink-0 animate-marquee items-center hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-10 pr-10" aria-hidden={copy === 1}>
              {coins.map((coin) => (
                <TickerItem key={`${copy}-${coin.t}`} coin={coin} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}