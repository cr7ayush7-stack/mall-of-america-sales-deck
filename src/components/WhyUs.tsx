import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";

// Animated Counter Component
const Counter = ({ from, to, suffix = "" }: { from: number; to: number; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => {
    return Math.round(latest).toLocaleString() + suffix;
  });

  useEffect(() => {
    if (inView) {
      const controls = animate(count, to, { duration: 2.5, ease: "easeOut" });
      return controls.stop;
    }
  }, [inView, count, to]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
};

const stats = [
  { value: 40, suffix: "M+", label: "Annual Visitors" },
  { value: 520, suffix: "+", label: "Retail Stores" },
  { value: 5.6, suffix: "M", label: "Square Feet" },
  { value: 27, suffix: "M", label: "Within 1-Day Drive" },
];

const WhyUs = () => {
  return (
    <section id="why-us" className="relative min-h-screen bg-background py-32 px-6 flex flex-col items-center justify-center">
      
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-center mb-20 max-w-4xl"
      >
        <p className="text-gold tracking-[0.4em] uppercase text-xs mb-6">
          The Opportunity
        </p>
        <h2 className="text-4xl md:text-6xl font-heading mb-6 leading-tight">
          A Destination Like <span className="italic text-gold">No Other</span>
        </h2>
        <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
          More than a shopping mall — a global landmark that draws millions, 
          hosts world-class events, and defines retail experience at scale.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 max-w-6xl w-full">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.15 }}
            className="text-center"
          >
            <div className="text-5xl md:text-7xl font-heading text-gold mb-3">
              <Counter from={0} to={stat.value} suffix={stat.suffix} />
            </div>
            <p className="text-white/60 tracking-widest uppercase text-xs md:text-sm">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Bottom Tagline */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.8 }}
        className="mt-24 max-w-3xl text-center"
      >
        <div className="w-16 h-[1px] bg-gold mx-auto mb-6"></div>
        <p className="text-white/80 text-lg italic font-heading">
          "Mall of America is the #1 most-visited destination in the United States — 
          drawing more visitors annually than Disney World, Graceland, and the Grand Canyon combined."
        </p>
      </motion.div>
    </section>
  );
};

export default WhyUs;