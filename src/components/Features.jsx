import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Wallet,
  Activity,
  ArrowLeftRight,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { fadeUp, staggerContainer } from '../hooks/useScrollAnimation';

const features = [
  {
    icon: BrainCircuit,
    title: 'AI Trading Signals',
    desc: 'A signal engine that scans 200+ markets in real time, surfacing high-confidence setups before the crowd moves.',
    tint: 'from-primary/25 to-violet/25 text-primary-soft',
    glow: 'bg-primary/15',
  },
  {
    icon: Wallet,
    title: 'Multi-chain Wallet',
    desc: 'Native self-custody across 30+ networks — one seed phrase, every chain, zero bridges to worry about.',
    tint: 'from-violet/25 to-cyan/25 text-violet',
    glow: 'bg-violet/15',
  },
  {
    icon: Activity,
    title: 'Portfolio Analytics',
    desc: 'Track performance, drawdown, and exposure with institutional-grade analytics that update every second.',
    tint: 'from-cyan/25 to-primary/25 text-cyan',
    glow: 'bg-cyan/15',
  },
  {
    icon: ArrowLeftRight,
    title: 'Instant Swaps',
    desc: '0-confirmation swaps routed across aggregated liquidity for the deepest price and the smallest spread.',
    tint: 'from-violet/25 to-primary/25 text-primary-soft',
    glow: 'bg-primary/15',
  },
  {
    icon: ShieldCheck,
    title: 'Institutional Security',
    desc: 'SOC 2 certified, MPC key sharding, and 98% cold storage — the same standards the biggest funds rely on.',
    tint: 'from-primary/25 to-cyan/25 text-cyan',
    glow: 'bg-cyan/15',
  },
  {
    icon: Sparkles,
    title: 'Automated Yield',
    desc: 'Deploy idle capital into optimized, audited strategies and let autonomous vaults compound it around the clock.',
    tint: 'from-cyan/25 to-violet/25 text-violet',
    glow: 'bg-violet/15',
  },
];

export default function Features() {
  return (
    <section id="features" className="section-pad relative">
      <div className="container-page">
        <SectionHeading
          eyebrow="Features"
          title={<>Everything you need to trade with <span className="text-gradient">total confidence.</span></>}
          description="Six tightly-integrated products that replace a dozen separate tools — designed to feel effortless."
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((f) => (
            <motion.article
              key={f.title}
              variants={fadeUp}
              className="group relative overflow-hidden rounded-3xl border border-white/8 bg-white/[0.025] p-7 backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:border-white/15 hover:bg-white/[0.04] hover:shadow-glow-blue"
            >
              {/* Hover glow wash */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -top-24 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full ${f.glow} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100`}
              />

              <div
                className={`relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br ${f.tint} transition-transform duration-500 group-hover:scale-110`}
              >
                <f.icon className="h-5 w-5" />
              </div>

              <h3 className="relative mt-6 font-display text-xl font-semibold tracking-tight">{f.title}</h3>
              <p className="relative mt-2.5 text-sm leading-relaxed text-muted">{f.desc}</p>

              <div className="relative mt-5 inline-flex -translate-x-1.5 items-center gap-1.5 text-sm font-medium text-primary-soft opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
                Learn more
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}