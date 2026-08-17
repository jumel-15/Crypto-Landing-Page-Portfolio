import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, ArrowRight, Play, ArrowUpRight } from 'lucide-react';
import { fadeUp, staggerContainer, EASE } from '../hooks/useScrollAnimation';

/* Mini-chart path for the dashboard mockup */
const CHART_POINTS = [
  [0, 120], [80, 110], [150, 124], [220, 88], [300, 100], [380, 62], [460, 76], [600, 30],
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
const areaPath = `${linePath} L 600,160 L 0,160 Z`;

const stats = [
  { value: '$2.4B+', label: '24h volume' },
  { value: '480K+', label: 'Active traders' },
  { value: '99.99%', label: 'Uptime' },
];

const coins = [
  { t: '₿', name: 'BTC', price: '$67,234', change: '+2.41%', up: true, tint: 'from-amber-400 to-orange-600' },
  { t: 'Ξ', name: 'ETH', price: '$3,512', change: '+1.82%', up: true, tint: 'from-indigo-400 to-violet-600' },
  { t: '◎', name: 'SOL', price: '$156.32', change: '+4.17%', up: true, tint: 'from-cyan-400 to-blue-600' },
];

function DashboardMockup() {
  return (
    <div className="glass-strong relative z-10 rounded-3xl p-5 shadow-card sm:p-6">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-medium">
          <span className="h-2 w-2 rounded-full bg-success shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
          Portfolio
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
        </div>
      </div>

      {/* Net value */}
      <div className="mt-5">
        <p className="text-[11px] font-medium uppercase tracking-widest text-muted">Net value</p>
        <div className="mt-1 flex items-end gap-3">
          <p className="font-display text-3xl font-semibold tracking-tight">$48,203.16</p>
          <span className="mb-1 inline-flex items-center gap-0.5 rounded-full bg-success/15 px-2 py-0.5 text-xs font-semibold text-success">
            <ArrowUpRight className="h-3 w-3" />
            12.4%
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-2">
        <svg viewBox="0 0 600 160" className="h-32 w-full sm:h-36" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="heroStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#5b7cfa" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
            <linearGradient id="heroFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5b7cfa" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#5b7cfa" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[40, 80, 120].map((y) => (
            <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          ))}
          <motion.path
            d={areaPath}
            fill="url(#heroFill)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.4 }}
          />
          <motion.path
            d={linePath}
            fill="none"
            stroke="url(#heroStroke)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.8, ease: 'easeInOut', delay: 0.6 }}
          />
          <motion.circle
            cx="600"
            cy="30"
            r="4.5"
            fill="#22d3ee"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 2.4, type: 'spring', stiffness: 300, damping: 15 }}
          />
        </svg>
      </div>

      {/* Coin rows */}
      <div className="mt-4 grid grid-cols-3 gap-3">
        {coins.map((c) => (
          <div key={c.name} className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
            <div className="flex items-center gap-1.5 text-xs font-medium text-muted">
              <span className={`flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br ${c.tint} text-[10px] font-bold text-white`}>
                {c.t}
              </span>
              {c.name}
            </div>
            <p className="mt-1.5 text-sm font-semibold tabular-nums">{c.price}</p>
            <p className="mt-0.5 text-xs font-medium text-success">{c.change}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function FloatingCard({ className, delay, coin }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.7, ease: EASE }}
      className={`absolute z-20 animate-float ${className}`}
    >
      <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3 shadow-card">
        <span className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${coin.tint} text-sm font-bold text-white`}>
          {coin.t}
        </span>
        <div>
          <p className="text-[11px] text-muted">{coin.name}</p>
          <p className="text-sm font-semibold tabular-nums">
            {coin.price} <span className="font-medium text-success">{coin.change}</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const yContent = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section ref={ref} id="home" className="relative overflow-hidden pb-24 pt-32 sm:pb-32 sm:pt-40">
      {/* Parallax background layers */}
      <motion.div aria-hidden="true" style={{ y: yBg }} className="pointer-events-none absolute inset-0">
        <div className="grid-bg grid-fade absolute inset-0" />
        <div className="absolute -top-40 left-1/2 h-[36rem] w-[58rem] -translate-x-1/2 rounded-full bg-primary/15 blur-[150px]" />
        <div className="absolute -left-40 top-24 h-96 w-96 rounded-full bg-violet/15 blur-[120px]" />
        <div className="absolute -right-40 top-40 h-96 w-96 rounded-full bg-cyan/15 blur-[120px]" />
        {/* Rotating accent ring */}
        <div className="animate-spin-slow absolute right-[8%] top-1/4 h-72 w-72 rounded-full border border-white/5 [mask-image:linear-gradient(180deg,#000_0%,transparent_60%)]" />
      </motion.div>

      <div className="container-page relative grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        {/* Copy */}
        <motion.div style={{ y: yContent, opacity }} variants={staggerContainer(0.12, 0.15)} initial="hidden" animate="visible">
          <motion.a
            href="#features"
            variants={fadeUp}
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 py-1.5 pl-2 pr-4 text-xs font-medium text-muted backdrop-blur transition-colors hover:border-white/20 hover:text-white"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            AI Trading Signals v2 is live
            <Sparkles className="h-3.5 w-3.5 text-primary-soft" />
          </motion.a>

          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display text-[2.75rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.25rem]"
          >
            Own the future of
            <br />
            <span className="text-gradient">digital wealth.</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Nexus unifies trading, DeFi yield, and portfolio intelligence in one beautifully crafted
            platform — engineered for speed, secured for absolute trust.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#cta" className="btn-primary group rounded-2xl px-7 py-3.5 text-sm hover:scale-[1.03] active:scale-[0.98]">
              Launch App
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href="#dashboard" className="btn-ghost group rounded-2xl px-7 py-3.5 text-sm">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 transition-colors duration-300 group-hover:bg-primary/25">
                <Play className="h-3 w-3 fill-current" />
              </span>
              Watch demo
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-14 flex items-center gap-10 sm:gap-14">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{s.value}</p>
                <p className="mt-1.5 text-xs uppercase tracking-wider text-muted">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Dashboard mockup + floating cards */}
        <motion.div
          initial={{ opacity: 0, y: 48, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          {/* Glow behind the mockup */}
          <div aria-hidden="true" className="absolute -inset-8 rounded-[3rem] bg-gradient-to-tr from-primary/20 via-violet/10 to-cyan/20 blur-3xl" />

          <DashboardMockup />

          <FloatingCard className="-right-4 -top-10 sm:-right-8" delay={1.0} coin={coins[0]} />
          <FloatingCard className="animate-float-slow -left-4 -bottom-12 sm:-left-10" delay={1.2} coin={coins[1]} />

          {/* Fee badge */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.5, duration: 0.6, ease: EASE }}
            className="absolute right-6 top-1/2 z-20 hidden -translate-y-16 lg:block"
          >
            <div className="glass animate-float flex items-center gap-2 rounded-2xl px-4 py-3 shadow-card">
              <Sparkles className="h-4 w-4 text-cyan" />
              <div>
                <p className="text-[11px] text-muted">Swap fee</p>
                <p className="text-sm font-semibold">0.00%</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}