import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const sections = [
  { id: "hero", label: "Home" },
  { id: "why-us", label: "Why Us" },
  { id: "retail", label: "Retail" },
  { id: "luxury", label: "Luxury" },
  { id: "dining", label: "Dining" },
  { id: "entertainment", label: "Entertainment" },
  { id: "events", label: "Events" },
  { id: "contact", label: "Contact" },
];

const FloatingNav = () => {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i].id);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    const lenis = (window as any).lenis;

    if (!element) return;

    if (lenis) {
      // Calculate distance to determine duration
      const currentY = window.scrollY;
      const targetY = element.offsetTop;
      const distance = Math.abs(targetY - currentY);

      // Scale duration based on distance
      // Short = 1.2s, Long = up to 3s
      const duration = Math.min(Math.max(distance / 800, 1.5), 5);

      lenis.scrollTo(element, {
        duration,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 1.5 }}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-end gap-5"
    >
      {sections.map((section) => (
        <button
          key={section.id}
          onClick={() => scrollToSection(section.id)}
          className="group flex items-center gap-3 cursor-pointer"
        >
          <span
            className={`text-[10px] uppercase tracking-[0.3em] transition-all duration-300 ${
              activeSection === section.id
                ? "text-gold opacity-100"
                : "text-white/0 group-hover:text-white/60 opacity-0 group-hover:opacity-100"
            }`}
          >
            {section.label}
          </span>

          <div className="relative flex items-center justify-center w-4 h-4">
            {activeSection === section.id && (
              <motion.div
                layoutId="activeDot"
                className="absolute inset-0 border border-gold rounded-full"
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              />
            )}

            <div
              className={`rounded-full transition-all duration-300 ${
                activeSection === section.id
                  ? "w-2 h-2 bg-gold"
                  : "w-1.5 h-1.5 bg-white/30 group-hover:bg-white/70"
              }`}
            />
          </div>
        </button>
      ))}
    </motion.nav>
  );
};

export default FloatingNav;