import { motion } from 'framer-motion';
import { staggerContainer, fadeUp } from '../hooks/useScrollAnimation';

/**
 * Shared section heading — eyebrow label, display title, and optional
 * description, with a consistent staggered entrance animation.
 *
 * `title` may contain JSX (e.g. a <span className="text-gradient">).
 */
export default function SectionHeading({ eyebrow, title, description, align = 'center' }) {
  return (
    <motion.div
      variants={staggerContainer(0.12)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <motion.span variants={fadeUp} className="eyebrow">
        {eyebrow}
      </motion.span>
      <motion.h2
        variants={fadeUp}
        className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p variants={fadeUp} className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}