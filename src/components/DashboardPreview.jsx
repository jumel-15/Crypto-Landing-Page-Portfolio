import { motion } from 'framer-motion';
import { Wallet, Plus, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { fadeUp, staggerContainer, scaleIn, EASE } from '../hooks/useScrollAnimation';

/* ---------- Chart geometry (computed once at module scope) ---------- */
const CHART_POINTS = [
  [0, 196], [70, 180], [140, 192], [200, 150], [260, 164],
  [330, 120], [390, 134], [450, 84], [510, 96], [600, 40],
];

function smoothPath(points) {
  let d = `M ${points[0][0]},${points[0][1]}`;
  for (let i = 1; i < points.length; i++) {
    const p0 = points[i - 1];
    const p1 = points[i];
    const p2 = points[i + 1] || p1;
    const mx = (p1[0] + p2[0]) / 2;
    const my = (p1[1] + p2[1]) / 2;
    d += ` C ${p0[0]},${p0[1]} ${p1[0]},${p1[1]} ${mx},${my}`;
  }
  return d;
}

const linePath = smoothPath(CHART_POINTS);
const areaPath = `${linePath} L 600,240 L 0,240 Z`;

/* ---------- Data ---------- */
const metrics = [
  { label: '24h change', value: '+$2,140.55', sub: '+1.72%', positive: true },
  { label: '7d return', value: '+8.43%', sub: '+$9,971.20', positive: true },
  { label: 'Est. APR', value: '12.4%', sub: 'Auto-compounding', positive: true },
  { label: 'Win rate', value: '72%', sub: 'AI signals (30d)', positive: true },
];

const allocation = [
  { name: 'Bitcoin', pct: 44, value: '$56.5K', color: '#5b7cfa' },
  { name: 'Ethereum', pct: 28, value: '$35.9K', color: '#8b5cf6' },
  { name: 'Solana', pct: 16, value: '$20.5K', color: '#22d3ee' },
  { name: 'Stablecoins', pct: 12, value: '$15.4K', color: '#475569' },
];

const transactions = [
  { symbol: 'B', tint: 'from-amber-400 to-orange-600', name: 'Bitcoin', meta: 'Bought · 2 hours ago', amount: '+0.42 BTC', value: '+$28,440', positive: true },
  { symbol: 'E', tint: 'from-indigo-400 to-violet-600', name: 'Ethereum', meta: 'Staked · 1 day ago', amount: '+2.10 ETH', value: '+$7,390', positive: true },
  { symbol: 'S', tint: 'from-cyan-400 to-blue-600', name: 'Solana', meta: 'Sold · 2 days ago', amount: '-120 SOL', value: '-$18,960', positive: false },
  { symbol: '$', tint: 'from-slate-400 to-slate-600', name: 'USDC', meta: 'Swap · 3 days ago', amount: '+$5,000', value: '+$5,000', positive: true },
];

const ranges = ['1H', '1D', '1W', '1M', '1Y', 'All'];

/* ---------- Sub-panels ---------- */

function AllocationDonut() {
  let acc = 0;
  const stops = allocation
    .map((a) => {
      const start = acc;
      acc += a.pct;
      return `${a.color} ${start}% ${acc}%`;
    })
    .join(', ');

  return (
    <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">Asset allocation</h3>
        <span className="text-xs text-muted">All chains</span>
      </div>

      <div className="mt-5 flex items-center gap-6">
        <div
          className="relative h-32 w-32 shrink-0 rounded-full transition-transform duration-500 hover:scale-105"
          style={{ background: `conic-gradient(${stops})` }}
        >
          <div className="absolute inset-3 flex items-center justify-center rounded-full bg-surface">
            <div className="text-center">
              <p className="font-display text-lg font-semibold tracking-tight">$128K</p>
              <p className="text-[10px] uppercase tracking-wider text-muted">Total</p>
            </div>
          </div>
        </div>

        <ul className="flex-1 space-y-3">
          {allocation.map((a) => (
            <li key={a.name} className="flex items-center justify-between gap-3 text-sm">
              <span className="flex items-center gap-2 text-muted">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: a.color }} />
                {a.name}
              </span>
              <span className="flex items-center gap-2 font-medium tabular-nums">
                {a.value}
                <span className="w-9 text-right text-xs text-muted">{a.pct}%</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Transactions() {
  return (
    <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-5">
      <h3 className="text-sm font-semibold">Recent activity</h3>
      <ul className="mt-4 space-y-4">
        {transactions.map((tx) => (
          <li key={tx.name} className="flex items-center gap-3">
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${tx.tint} text-xs font-bold text-white`}>
              {tx.symbol}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">{tx.name}</p>
              <p className="truncate text-xs text-muted">{tx.meta}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium tabular-nums">{tx.amount}</p>
              <p className={`text-xs font-medium tabular-nums ${tx.positive ? 'text-success' : 'text-danger'}`}>{tx.value}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProfitChart() {
  return (
    <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold">Profit &amp; loss</h3>
          <p className="mt-1 text-xs text-muted">Last 12 months</p>
        </div>
        <div className="flex items-center gap-1 rounded-full border border-white/5 bg-white/[0.03] p-1">
          {ranges.map((r, i) => (
            <button
              key={r}
              type="button"
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                i === 3 ? 'bg-white/10 text-white' : 'text-muted hover:text-white'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 600 240" className="mt-4 h-52 w-full sm:h-60" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="chartStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5b7cfa" />
            <stop offset="55%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
          <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5b7cfa" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#5b7cfa" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[40, 80, 120, 160, 200].map((y) => (
          <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="rgba(255,255,255,0.045)" strokeWidth="1" strokeDasharray="3 5" />
        ))}
        <motion.path
          d={areaPath}
          fill="url(#chartFill)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.1 }}
        />
        <motion.path
          d={linePath}
          fill="none"
          stroke="url(#chartStroke)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.2, ease: 'easeInOut', delay: 0.2 }}
        />
        <motion.circle
          cx="600"
          cy="40"
          r="5"
          fill="#22d3ee"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 2.4, type: 'spring', stiffness: 300, damping: 14 }}
        />
        <motion.circle
          cx="600"
          cy="40"
          r="11"
          fill="none"
          stroke="#22d3ee"
          strokeOpacity="0.4"
          initial={{ scale: 0.6, opacity: 0 }}
          whileInView={{ scale: 1.6, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 2.5, duration: 1.2, repeat: Infinity, repeatType: 'reverse', ease: 'easeOut' }}
        />
      </svg>
    </div>
  );
}

/* ---------- Section ---------- */

export default function DashboardPreview() {
  return (
    <section id="dashboard" className="section-pad relative">
      <div className="container-page">
        <SectionHeading
          eyebrow="Dashboard"
          title={<>One dashboard to <span className="text-gradient">command it all.</span></>}
          description="Live balances, performance, and allocation — beautifully organized and updated in real time."
        />

        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="relative mt-16"
        >
          {/* Glow behind the frame */}
          <div aria-hidden="true" className="absolute -inset-6 rounded-[3rem] bg-gradient-to-r from-primary/20 via-violet/15 to-cyan/20 blur-2xl" />

          <div className="glass-strong @container relative overflow-hidden rounded-[2rem] p-5 shadow-card sm:p-7">
            {/* Header row */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-violet shadow-glow-blue">
                  <Wallet className="h-5 w-5 text-white" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Portfolio overview</p>
                  <p className="text-xs text-muted">Updated just now</p>
                </div>
              </div>
              <button type="button" className="btn-primary group rounded-xl px-4 py-2.5 text-sm">
                <Plus className="h-4 w-4" />
                Add funds
              </button>
            </div>

            {/* Balance card */}
            <div className="relative mt-5 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-primary/20 via-violet/15 to-cyan/15 p-6">
              <div aria-hidden="true" className="absolute -right-10 -top-14 h-40 w-40 rounded-full bg-cyan/20 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
              <p className="relative text-xs font-medium uppercase tracking-widest text-white/60">Total balance</p>
              <div className="relative mt-2 flex flex-wrap items-end gap-4">
                <p className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">$128,540.92</p>
                <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-success/20 px-2.5 py-1 text-xs font-semibold text-success">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  +$2,140.55 today
                </span>
              </div>
              <p className="relative mt-2 text-xs text-white/50">Across 12 wallets · 4 chains</p>
            </div>

            {/* Metrics */}
            <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {metrics.map((m) => (
                <div key={m.label} className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-muted">{m.label}</p>
                  <p className={`mt-1.5 font-display text-lg font-semibold tabular-nums ${m.positive ? 'text-success' : 'text-danger'}`}>{m.value}</p>
                  <p className="mt-0.5 text-xs text-muted">{m.sub}</p>
                </div>
              ))}
            </div>

            {/* Chart + allocation + activity */}
            <div className="mt-5 grid gap-3 @3xl:grid-cols-3">
              <div className="@3xl:col-span-2">
                <ProfitChart />
              </div>
              <div className="space-y-3">
                <AllocationDonut />
                <Transactions />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-8 text-center text-sm text-muted"
        >
          Live demo with sample data — <span className="text-white/70">connect your wallet to see it with your portfolio.</span>
        </motion.p>
      </div>
    </section>
  );
}