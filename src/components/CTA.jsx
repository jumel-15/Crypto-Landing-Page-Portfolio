import { motion } from 'framer-motion';
import { ArrowRight, Rocket, ShieldCheck } from 'lucide-react';
import { fadeUp, staggerContainer } from '../hooks/useScrollAnimation';

export default function CTA() {
  return (
    <section id="cta" className="section-pad">
      <div className="container-page">
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="relative overflow-hidden rounded-[2.5rem] border border-white/10 px-6 py-20 text-center sm:px-16 sm:py-24"
        >
          {/* Background layers */}
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-primary/25 via-violet/20 to-cyan/20" />
          <div aria-hidden="true" className="grid-bg grid-fade absolute inset-0 opacity-50" />
          <div aria-hidden="true" className="animate-pulse-soft absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary/25 blur-[110px]" />
          <div aria-hidden="true" className="animate-float-slow absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-cyan/20 blur-[110px]" />

          <motion.div variants={fadeUp} className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white/80 backdrop-blur">
              <Rocket className="h-3.5 w-3.5 text-cyan" />
              Join 480,000+ traders
            </span>

            <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]">
              Ready to enter the
              <br />
              <span className="text-gradient">new economy?</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/70">
              Create your free account in under two minutes. Trade, earn, and manage your entire portfolio
              from one beautifully crafted platform.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#home" className="btn-primary group rounded-2xl px-8 py-4 text-base hover:scale-[1.03] active:scale-[0.98]">
                Launch App
                <ArrowRight className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a href="#pricing" className="btn-ghost rounded-2xl px-8 py-4 text-base">
                View pricing
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/55">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-success" />
                No credit card required
              </span>
              <span>Free plan forever</span>
              <span>Cancel anytime</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}