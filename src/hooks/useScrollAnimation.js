import { useEffect, useRef } from 'react';
import { useAnimation, useInView } from 'framer-motion';

/**
 * Shared easing curve — a smooth "expo-out" style used across the site so
 * every animation feels like it belongs to one system.
 */
export const EASE = [0.22, 1, 0.36, 1];

/* ---------- Shared variants ---------- */

/** Fade up + slight rise, the workhorse entrance. */
export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE },
  },
};

/** Pure fade. */
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8, ease: EASE },
  },
};

/** Fade + scale for cards and panels. */
export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: EASE },
  },
};

/** Parent container that staggers its children's `visible` state. */
export const staggerContainer = (stagger = 0.08, delayChildren = 0) => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren } },
});

/**
 * useScrollAnimation
 * -----------------
 * Spins up a `ref` + animation controls tied to scroll visibility.
 * Spread the returned object directly onto a <motion.*> element and the
 * element will animate from `hidden` → `visible` the first time it enters
 * the viewport.
 *
 *   const scroll = useScrollAnimation({ amount: 0.2 });
 *   <motion.div {...scroll}>…</motion.div>
 */
export default function useScrollAnimation({
  amount = 0.2,
  once = true,
  variants = fadeUp,
} = {}) {
  const ref = useRef(null);
  const controls = useAnimation();
  const inView = useInView(ref, { amount, once });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    } else if (!once) {
      controls.start('hidden');
    }
  }, [controls, inView, once]);

  return {
    ref,
    initial: 'hidden',
    animate: controls,
    variants,
    inView,
  };
}