import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarketTicker from './components/MarketTicker';
import TrustedBy from './components/TrustedBy';
import Features from './components/Features';
import DashboardPreview from './components/DashboardPreview';
import Security from './components/Security';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-background font-sans text-ink antialiased">
      {/* Ambient background — fixed aurora orbs behind everything */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-48 left-1/2 h-[42rem] w-[70rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[150px]" />
        <div className="animate-pulse-soft absolute left-[-12rem] top-[30%] h-[34rem] w-[34rem] rounded-full bg-violet/10 blur-[150px]" />
        <div className="absolute right-[-14rem] top-[45%] h-[34rem] w-[34rem] rounded-full bg-cyan/[0.07] blur-[150px]" />
      </div>

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <MarketTicker />
        <TrustedBy />
        <Features />
        <DashboardPreview />
        <Security />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}