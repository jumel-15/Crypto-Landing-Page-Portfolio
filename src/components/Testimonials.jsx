import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { fadeUp, staggerContainer } from '../hooks/useScrollAnimation';

const testimonials = [
  {
    quote:
      "Nexus replaced three tools and a spreadsheet for our desk. The AI signals alone paid for the platform in the first month — accuracy is genuinely uncanny.",
    name: 'Alex Morgan',
    role: 'Head of Trading',
    company: 'Meridian Capital',
    initials: 'AM',
    tint: 'from-primary to-violet',
  },
  {
    quote:
      "The cleanest crypto product I've used in a decade of building fintech. It feels like a consumer app but is engineered like an exchange back-office.",
    name: 'Priya Sharma',
    role: 'Founder & CEO',
    company: 'Blockforge',
    initials: 'PS',
    tint: 'from-cyan to-primary',
  },
  {
    quote:
      "Cold storage, MPC, proof-of-reserves — they don't just say it, they show it. Our treasury team moved $4M through Nexus without a single hiccup.",
    name: 'Daniel Okafor',
    role: 'DeFi Lead',
    company: 'Lumina Ventures',
    initials: 'DO',
    tint: 'from-violet to-cyan',
  },
];

function Stars() {
  return (
    <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-pad relative">
      <div className="container-page">
        <SectionHeading
          eyebrow="Testimonials"
          title={<>Loved by the people <span className="text-gradient">moving real money.</span></>}
          description="Traders, founders, and treasury teams trust Nexus with hundreds of millions in assets."
        />

        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-16 grid gap-5 md:grid-cols-3"
        >
          {testimonials.map((t) => (
            <motion.figure
              key={t.name}
              variants={fadeUp}
              className="group relative flex flex-col rounded-3xl border border-white/8 bg-white/[0.025] p-7 backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:border-white/15 hover:bg-white/[0.04] hover:shadow-card"
            >
              <Quote className="h-8 w-8 text-primary/30 transition-colors duration-500 group-hover:text-primary/60" />

              <Stars />

              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-white/80">
                “{t.quote}”
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-white/8 pt-5">
                <span className={`flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${t.tint} text-sm font-bold text-white shadow-glow-blue`}>
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted">
                    {t.role} · <span className="text-white/60">{t.company}</span>
                  </p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}