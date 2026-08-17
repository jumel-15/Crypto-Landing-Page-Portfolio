import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Headphones } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { fadeUp, staggerContainer } from '../hooks/useScrollAnimation';

const faqs = [
  {
    q: 'Is Nexus a custodial platform?',
    a: 'No — Nexus is self-custodial by default. Your keys are secured with MPC sharding on your own devices, and we never have unilateral access to your funds. Institutional clients can opt into qualified custody through our partners if they prefer.',
  },
  {
    q: 'Which chains and assets are supported?',
    a: 'Over 30 networks including Ethereum, Solana, Base, Arbitrum, Optimism, Polygon, and Avalanche, with 300+ tokens listed on day one. We add new chains on a weekly basis — you can track the roadmap publicly.',
  },
  {
    q: 'How are my funds protected?',
    a: '98% of balances are held in cold storage, every withdrawal is multi-signature, and we maintain a $200M insurance fund. We publish real-time proof-of-reserves, and all smart contracts are audited quarterly by independent firms.',
  },
  {
    q: 'What are the trading fees?',
    a: 'Spot trading starts at 0.05% and drops to 0% for Pro subscribers. Swaps are routed across aggregated liquidity with no platform markup, and deposits are always free.',
  },
  {
    q: 'Can I use an API or automated strategies?',
    a: 'Yes. Pro and Enterprise plans include full REST and WebSocket APIs, plus a sandbox environment. Automated yield vaults run on-chain 24/7 and can be configured entirely from the dashboard.',
  },
  {
    q: 'Do you support self-custody hardware wallets?',
    a: 'Absolutely. Connect Ledger, Trezor, or any WalletConnect-enabled wallet. You can trade directly from cold storage — your keys never touch the internet.',
  },
];

function FaqItem({ faq, isOpen, onToggle, index }) {
  return (
    <div className="border-b border-white/8">
      <button
        type="button"
        id={`faq-q-${index}`}
        aria-expanded={isOpen}
        aria-controls={`faq-a-${index}`}
        onClick={onToggle}
        className="group flex w-full items-center justify-between gap-6 py-6 text-left"
      >
        <span className={`font-display text-lg font-medium tracking-tight transition-colors ${isOpen ? 'text-white' : 'group-hover:text-white'}`}>
          {faq.q}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
            isOpen ? 'border-primary/40 bg-primary/10 text-primary-soft' : 'border-white/10 bg-white/5 text-muted'
          }`}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-a-${index}`}
            role="region"
            aria-labelledby={`faq-q-${index}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pb-6 pr-12 text-sm leading-relaxed text-muted">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section-pad relative">
      <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* Sticky intro */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title={<>Questions? <span className="text-gradient">Answered.</span></>}
            description="Everything you need to know about the platform. Can't find what you're looking for? Our team is one message away."
          />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-8 flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-5 backdrop-blur transition-colors hover:border-white/15"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-violet shadow-glow-blue">
              <Headphones className="h-5 w-5 text-white" />
            </span>
            <div className="flex-1">
              <p className="text-sm font-semibold">Still have questions?</p>
              <p className="mt-0.5 text-xs text-muted">Our support team replies in under 2 hours.</p>
            </div>
            <a
              href="#cta"
              className="text-sm font-medium text-primary-soft underline-offset-4 hover:underline"
            >
              Contact
            </a>
          </motion.div>
        </div>

        {/* Accordion */}
        <motion.div variants={staggerContainer(0.06)} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
          {faqs.map((faq, i) => (
            <motion.div key={faq.q} variants={fadeUp}>
              <FaqItem
                faq={faq}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}