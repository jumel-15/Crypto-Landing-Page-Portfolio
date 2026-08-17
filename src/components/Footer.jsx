import { Zap, Twitter, Github, Linkedin, Youtube, Send, MessageCircle, Globe } from 'lucide-react';

const columns = [
  {
    title: 'Product',
    links: ['Features', 'Pricing', 'Markets', 'Security', 'Mobile App'],
    hrefs: ['#features', '#pricing', '#markets', '#security', '#home'],
  },
  {
    title: 'Resources',
    links: ['Documentation', 'API Reference', 'Blog', 'Community', 'Status'],
    hrefs: ['#home', '#home', '#home', '#home', '#home'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Press Kit', 'Brand', 'Contact'],
    hrefs: ['#home', '#home', '#home', '#home', '#cta'],
  },
  {
    title: 'Legal',
    links: ['Terms of Service', 'Privacy Policy', 'Cookie Policy', 'Risk Disclosure', 'Licenses'],
    hrefs: ['#home', '#home', '#home', '#home', '#home'],
  },
];

const socials = [
  { icon: Twitter, label: 'X (Twitter)' },
  { icon: Github, label: 'GitHub' },
  { icon: Linkedin, label: 'LinkedIn' },
  { icon: Youtube, label: 'YouTube' },
  { icon: Send, label: 'Telegram' },
  { icon: MessageCircle, label: 'Discord' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-white/[0.015]">
      <div className="container-page pt-16 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2.6fr]">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-2.5" aria-label="Nexus home">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-violet shadow-glow-blue">
                <Zap className="h-4 w-4 text-white" fill="currentColor" />
              </span>
              <span className="font-display text-lg font-semibold tracking-tight">Nexus</span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              The next-generation crypto platform for trading, yield, and portfolio intelligence —
              built for speed, secured for absolute trust.
            </p>

            <div className="mt-6 flex items-center gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#home"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/8 bg-white/[0.03] text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:text-white hover:shadow-glow-blue"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((col) => (
              <nav key={col.title} aria-label={`${col.title} links`}>
                <h4 className="text-sm font-semibold">{col.title}</h4>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link, i) => (
                    <li key={link}>
                      <a
                        href={col.hrefs[i]}
                        className="text-sm text-muted transition-colors hover:text-white"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-muted">
            © 2026 Nexus Labs Inc. All rights reserved. · Designed &amp; built by
            <span className="text-white/80"> Jumel Fernandez</span>
          </p>

          <div className="flex items-center gap-6 text-xs text-muted">
            <a href="#home" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
              <Globe className="h-3.5 w-3.5" />
              English
            </a>
            <span className="inline-flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              All systems operational
            </span>
          </div>
        </div>

        <p className="mt-8 text-center text-[11px] leading-relaxed text-muted/70">
          Cryptocurrency trading involves substantial risk. Nothing on this page is financial advice.
          Sample data shown for demonstration purposes only.
        </p>
      </div>
    </footer>
  );
}