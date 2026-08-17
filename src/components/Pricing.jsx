import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { fadeUp, staggerContainer } from '../hooks/useScrollAnimation';

const plans = [
  {
    name: 'Starter',
    tagline: 'For getting started with crypto',
    monthly: 0,
    annual: 0,
    cta: 'Start for free',
    highlight: false,
    features: [
      'Unlimited crypto trades',
      'One portfolio dashboard',
      'AI signals (5 / day)',
      'Standard support',
    ],
  },
  {
    name: 'Pro',
    tagline: 'For serious traders & builders',
    monthly: 29,
    annual: 23,
    cta: 'Go Pro',
    highlight: true,
    features: [
      'Everything in Starter',
      'Unlimited AI trading signals',
      'Automated yield strategies',
      'Multi-chain wallet (30+ networks)',
      'Priority 24/7 support',
    ],
  },
  {
    name: 'Enterprise',
    tagline: 'For funds & institutions',
    custom: true,
    cta: 'Contact sales',
    highlight: false,
    features: [
      'Everything in Pro',
      'Dedicated account manager',
      'Custom custody & compliance',
      'Full API & white-label',
      'SLA with audit reporting',
    ],
  },
];

function PlanCard({ plan, annual }) {
  const isFree = plan.monthly === 0;
  const price = plan.custom
    ? 'Custom'
    : annual
      ? `$${plan.annual}`
      : `$${plan.monthly}`;

  const suffix = plan.custom ? null : isFree ? 'free forever' : `per month${annual ? ', billed annually' : ''}`;

  const card = (
    <div className="flex h-full flex-col p-8">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-xl font-semibold tracking-tight">{plan.name}</h3>
        {plan.highlight && (
          <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-primary to-violet px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-glow-blue">
            <Sparkles className="h-3 w-3" />
            Most popular
          </span>
        )}
      </div>
      <p className="mt-2 text-sm text-muted">{plan.tagline}</p>

      <div className="mt-6 flex items-end gap-2">
        <span className="font-display text-5xl font-semibold tracking-tight">{price}</span>
        {suffix && <span className="mb-1.5 text-sm text-muted">{suffix}</span>}
      </div>

      <a
        href="#cta"
        className={`mt-7 inline-flex items-center justify-center rounded-2xl px-5 py-3.5 text-sm font-semibold transition-all ${
          plan.highlight
            ? 'btn-primary hover:scale-[1.03] active:scale-[0.98]'
            : 'btn-ghost'
        }`}
      >
        {plan.cta}
      </a>

      <div className="my-7 h-px bg-white/8" />

      <ul className="space-y-3.5">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm text-white/75">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary-soft">
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            {f}
          </li>
        ))}
      </ul>
    </div>
  );

  // Highlighted plan gets a gradient ring wrapper + glow
  if (plan.highlight) {
    return (
      <div className="relative h-full rounded-[2rem] bg-gradient-to-b from-primary via-violet to-cyan p-[1.5px] shadow-glow-blue transition-transform duration-500 hover:-translate-y-2">
        <div className="h-full rounded-[calc(2rem-1.5px)] bg-background/95 backdrop-blur-xl">{card}</div>
      </div>
    );
  }

  return (
    <div className="h-full rounded-[2rem] border border-white/8 bg-white/[0.02] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-white/15 hover:bg-white/[0.04]">
      {card}
    </div>
  );
}

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="section-pad relative">
      <div className="container-page">
        <SectionHeading
          eyebrow="Pricing"
          title={<>Simple pricing, <span className="text-gradient">scaled to you.</span></>}
          description="Start free, upgrade when you're ready. No hidden fees — cancel anytime."
        />

        {/* Billing toggle */}
        <div className="mt-10 flex justify-center">
          <div className="relative inline-flex items-center rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur">
            {[
              { label: 'Monthly', value: false },
              { label: 'Annual', value: true },
            ].map((opt) => {
              const active = annual === opt.value;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setAnnual(opt.value)}
                  className="relative rounded-full px-5 py-2 text-sm font-medium"
                >
                  {active && (
                    <motion.span
                      layoutId="billing-pill"
                      className="absolute inset-0 rounded-full bg-white/10 ring-1 ring-white/15"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className={`relative ${active ? 'text-white' : 'text-muted'}`}>
                    {opt.label}
                    {opt.label === 'Annual' && (
                      <span className="ml-1.5 text-[10px] font-bold text-cyan">-20%</span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Plans */}
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-14 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-5"
        >
          {plans.map((plan) => (
            <motion.div key={plan.name} variants={fadeUp} className="h-full">
              <PlanCard plan={plan} annual={annual} />
            </motion.div>
          ))}
        </motion.div>

        <p className="mt-10 text-center text-sm text-muted">
          Need a custom plan for your team?{' '}
          <a href="#cta" className="font-medium text-primary-soft underline-offset-4 hover:underline">
            Talk to us →
          </a>
        </p>
      </div>
    </section>
  );
}