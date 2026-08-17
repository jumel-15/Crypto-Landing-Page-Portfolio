import { motion } from 'framer-motion';
import { Vault, KeyRound, Lock, FileCheck, ShieldCheck } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { fadeUp, staggerContainer } from '../hooks/useScrollAnimation';

const pillars = [
  {
    icon: Vault,
    title: 'Cold storage',
    desc: '98% of client assets are held in offline, geographically distributed vaults — physically unreachable by attackers.',
    tint: 'from-primary/25 to-violet/25 text-primary-soft',
  },
  {
    icon: KeyRound,
    title: 'Multi-signature',
    desc: 'Every withdrawal requires approval from multiple independent guardians across separate jurisdictions.',
    tint: 'from-violet/25 to-cyan/25 text-violet',
  },
  {
    icon: Lock,
    title: 'Encryption',
    desc: 'AES-256 encryption at rest, TLS 1.3 in transit, and MPC key sharding so no single party ever holds a full key.',
    tint: 'from-cyan/25 to-primary/25 text-cyan',
  },
  {
    icon: FileCheck,
    title: 'Continuous audits',
    desc: 'Quarterly third-party audits, real-time proof-of-reserves, and an open bug bounty that keeps us honest.',
    tint: 'from-primary/25 to-cyan/25 text-primary-soft',
  },
];

const badges = ['SOC 2 Type II', 'ISO 27001', 'MPC-CMP', '100% Cold Storage', '24/7 Monitoring', 'Public Bug Bounty'];

const stats = [
  { value: '$12B+', label: 'Assets protected' },
  { value: '38M+', label: 'Transactions secured' },
  { value: '0', label: 'Security breaches' },
];

export default function Security() {
  return (
    <section id="security" className="section-pad relative">
      <div className="container-page">
        <SectionHeading
          eyebrow="Security"
          title={<>Bank-grade security, <span className="text-gradient">built for the open internet.</span></>}
          description="Your assets deserve more than good intentions. We engineer security the way our competitors only promise it."
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {pillars.map((pillar) => (
            <motion.div
              key={pillar.title}
              variants={fadeUp}
              className="group relative overflow-hidden rounded-3xl border border-white/8 bg-white/[0.025] p-7 backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:border-white/15 hover:bg-white/[0.04] hover:shadow-glow-violet"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br ${pillar.tint} transition-transform duration-500 group-hover:scale-110`}>
                <pillar.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-6 font-display text-lg font-semibold tracking-tight">{pillar.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{pillar.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Certification badges */}
        <motion.div
          variants={staggerContainer(0.06)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          {badges.map((b) => (
            <motion.span
              key={b}
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-white/70 backdrop-blur transition-colors hover:border-white/20 hover:text-white"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-primary-soft" />
              {b}
            </motion.span>
          ))}
        </motion.div>

        {/* Trust stats */}
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mx-auto mt-16 grid max-w-3xl grid-cols-3 divide-x divide-white/8 rounded-3xl border border-white/8 bg-white/[0.02] py-8 backdrop-blur"
        >
          {stats.map((s) => (
            <motion.div key={s.label} variants={fadeUp} className="px-4 text-center">
              <p className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{s.value}</p>
              <p className="mt-1.5 text-xs uppercase tracking-wider text-muted">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}