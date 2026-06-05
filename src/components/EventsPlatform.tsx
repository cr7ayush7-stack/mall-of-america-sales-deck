import { motion } from "framer-motion";

const eventRows = [
  {
    eyebrow: "Live Performance Platform",
    title: "Concerts & Live Performances",
    description:
      "From headline appearances to high-energy seasonal programming, the property functions as an always-on stage with built-in foot traffic, premium visibility, and year-round audience momentum.",
    bullets: [
      "High-traffic destination with built-in audience",
      "Ideal for performances, appearances, and launches",
      "Entertainment that amplifies brand presence",
    ],
    image:
      "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    eyebrow: "Brand Visibility Engine",
    title: "Brand Activations & Sponsorships",
    description:
      "Transform the property into an immersive brand platform through pop-ups, experiential campaigns, seasonal takeovers, product launches, and high-impact sponsorship moments.",
    bullets: [
      "Pop-ups, sampling, and experiential installs",
      "Sponsorship moments across high-visibility zones",
      "Built for social sharing and measurable engagement",
    ],
    image:
      "https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    eyebrow: "Corporate Opportunity",
    title: "Corporate Events & Conventions",
    description:
      "Flexible event environments support private gatherings, corporate showcases, business events, and large-format programming within one of the most visited commercial destinations in North America.",
    bullets: [
      "Flexible spaces for meetings and showcases",
      "Premium setting for partners and enterprise brands",
      "Scalable for conventions, launches, and private events",
    ],
    image:
      "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
];

const stats = [
  { value: "40M+", label: "Annual Visitors" },
  { value: "12+", label: "Dedicated Event Spaces" },
  { value: "520+", label: "Brand Partners" },
  { value: "500+", label: "Annual Events" },
];

const EventsPlatform = () => {
  return (
    <section id="events" className="relative min-h-screen bg-[#0A0A0A] overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg?auto=compress&cs=tinysrgb&w=1920)",
        }}
      />

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "rgba(0, 0, 0, 0.82)" }}
      />

      {/* Cinematic fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/40 to-black/95" />

      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[260px] bg-gold/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <p className="text-gold tracking-[0.4em] uppercase text-xs mb-6">
            Events & Platform
          </p>

          <h2 className="text-5xl md:text-7xl font-heading mb-8 leading-tight text-white">
            One Venue. 40 Million{" "}
            <span className="italic text-gold">Reasons.</span>
          </h2>

          <div className="w-24 h-[1px] bg-gold mx-auto mb-8" />

          <p className="text-white/60 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-light">
            More than a destination, Mall of America is a commercial platform
            for performances, activations, partnerships, and large-scale events
            designed to turn attention into business action.
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="grid grid-cols-2 md:grid-cols-4 border-t border-b border-white/10 mb-24"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`py-10 px-6 text-center ${
                index !== stats.length - 1 ? "md:border-r border-white/10" : ""
              }`}
            >
              <p className="text-gold text-3xl md:text-5xl font-heading mb-3">
                {stat.value}
              </p>
              <p className="text-white/45 text-[11px] uppercase tracking-[0.3em]">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Stacked Rows */}
        <div className="space-y-20">
          {eventRows.map((row, index) => (
            <motion.div
              key={row.title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: index * 0.08 }}
              className="grid md:grid-cols-2 gap-10 md:gap-16 items-center"
            >
              {/* Image */}
              <div
                className={`relative min-h-[420px] overflow-hidden border border-white/10 ${
                  index % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                  style={{ backgroundImage: `url(${row.image})` }}
                />
                <div className="absolute inset-0 bg-black/35" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gold/40" />
              </div>

              {/* Text */}
              <div className={`${index % 2 === 1 ? "md:order-1" : ""}`}>
                <p className="text-gold tracking-[0.35em] uppercase text-[11px] mb-5">
                  {row.eyebrow}
                </p>

                <h3 className="text-3xl md:text-5xl font-heading text-white mb-6 leading-tight">
                  {row.title}
                </h3>

                <div className="w-16 h-[1px] bg-gold mb-8" />

                <p className="text-white/60 text-base md:text-lg leading-relaxed font-light mb-8 max-w-xl">
                  {row.description}
                </p>

                <ul className="space-y-4">
                  {row.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-4 text-white/55 text-sm md:text-base font-light"
                    >
                      <span className="text-gold mt-[2px]">✦</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-center mt-24"
        >
          <p className="text-white/40 text-[10px] tracking-[0.5em] uppercase mb-8">
            Sponsorship, Booking & Activation Opportunities
          </p>

          <button className="group relative overflow-hidden bg-transparent border border-gold text-gold px-12 py-4 uppercase tracking-[0.3em] text-xs transition-all duration-500">
            <span className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            <span className="relative group-hover:text-black transition-colors duration-500">
              Book Your Event
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default EventsPlatform;