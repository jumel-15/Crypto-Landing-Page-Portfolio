import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../hooks/useScrollAnimation';

/*
 * Wordmarks are styled text (no external logo assets) so the section stays
 * lightweight and dependency-free. Each brand gets a distinct typographic
 * treatment to read like a real logo.
 */
const brands = [
  { name: 'Ethereum', cls: 'font-bold tracking-tight' },
  { name: 'Solana', cls: 'font-semibold italic' },
  { name: 'Polygon', cls: 'font-black tracking-[0.18em] uppercase text-sm' },
  { name: 'Chainlink', cls: 'font-medium tracking-widest' },
  { name: 'Aave', cls: 'font-bold lowercase' },
  { name: 'Uniswap', cls: 'font-extrabold' },
  { name: 'Arbitrum', cls: 'font-semibold tracking-tight' },
  { name: 'Optimism', cls: 'font-black uppercase' },
  { name: 'The Graph', cls: 'font-bold italic tracking-wide' },
  { name: 'Polkadot', cls: 'font-medium uppercase tracking-[0.12em]' },
];

export default function TrustedBy() {
  return (
    <section className="py-16 sm:py-20" aria-label="Trusted by leading Web3 teams">
      <div className="container-page">
        <motion.div variants={staggerContainer(0.05)} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}>
          <motion.p variants={fadeUp} className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            Trusted by teams building the open economy
          </motion.p>
          <div className="mt-9 grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {brands.map((brand) => (
              <motion.div
                key={brand.name}
                variants={fadeUp}
                className={`flex cursor-default items-center justify-center text-lg text-white/30 grayscale transition-all duration-300 hover:scale-105 hover:text-white/85 hover:grayscale-0 ${brand.cls}`}
              >
                {brand.name}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}