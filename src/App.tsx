import { useEffect } from "react";
import Lenis from "lenis";

import Hero from "./components/Hero";
import WhyUs from "./components/WhyUs";
import Retail from "./components/Retail";
import Luxury from "./components/Luxury";
import Dining from "./components/Dining";
import Entertainment from "./components/Entertainment";
import EventsPlatform from "./components/EventsPlatform";
import CTAContact from "./components/CTAContact";
import FloatingNav from "./components/FloatingNav";

function App() {
  useEffect(() => {
    const lenis = new Lenis({
  lerp: 0.06,
  wheelMultiplier: 0.9,
  touchMultiplier: 1.2,
  smoothWheel: true,
  infinite: false,
});

    (window as any).lenis = lenis;

    let rafId: number;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete (window as any).lenis;
    };
  }, []);

  return (
    <main>
      <FloatingNav />
      <Hero />
      <WhyUs />
      <Retail />
      <Luxury />
      <Dining />
      <Entertainment />
      <EventsPlatform />
      <CTAContact />
    </main>
  );
}

export default App;