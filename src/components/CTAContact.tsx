import { motion } from "framer-motion";

const actionPaths = [
  {
    title: "Retail Leasing",
    description:
      "Position your brand inside one of the most visited commercial destinations in North America with premium visibility and sustained foot traffic.",
    email: "leasing@mallofamerica.com",
    cta: "Start Leasing Conversation",
  },
  {
    title: "Sponsorship & Partnerships",
    description:
      "Activate at scale through branded experiences, seasonal takeovers, sponsorship packages, and high-impact consumer touchpoints.",
    email: "partnerships@mallofamerica.com",
    cta: "Explore Partnerships",
  },
  {
    title: "Event Booking",
    description:
      "Bring your launch, performance, corporate gathering, or live experience to a venue built for attention, energy, and audience reach.",
    email: "events@mallofamerica.com",
    cta: "Book an Event",
  },
];

const CTAContact = () => {
  return (
    <section id="contact" className="relative min-h-screen bg-[#0A0A0A] overflow-hidden">
      {/* subtle ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[260px] bg-gold/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0A0A0A] to-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-24"
        >
          <p className="text-gold tracking-[0.4em] uppercase text-xs mb-6">
            Get Started
          </p>

          <h2 className="text-5xl md:text-7xl font-heading mb-8 leading-tight text-white">
            Your Audience Is Already{" "}
            <span className="italic text-gold">Here.</span>
          </h2>

          <div className="w-24 h-[1px] bg-gold mx-auto mb-8" />

          <p className="text-white/60 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-light">
            Mall of America is more than a location — it is a platform for
            leasing, partnerships, and experiences designed to move brands from
            visibility to real commercial momentum.
          </p>
        </motion.div>

        {/* Action Paths */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {actionPaths.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="border border-white/10 bg-white/[0.02] p-8 md:p-10 flex flex-col justify-between min-h-[360px]"
            >
              <div>
                <div className="w-12 h-[1px] bg-gold mb-6" />

                <h3 className="text-2xl md:text-3xl font-heading text-white mb-5">
                  {item.title}
                </h3>

                <p className="text-white/60 leading-relaxed font-light mb-8">
                  {item.description}
                </p>

                <a
                  href={`mailto:${item.email}`}
                  className="inline-block text-gold text-xs md:text-sm tracking-[0.2em] uppercase hover:text-white transition-colors duration-300"
                >
                  {item.email}
                </a>
              </div>

              <div className="mt-10">
                <a
                  href={`mailto:${item.email}`}
                  className="group relative inline-flex overflow-hidden bg-transparent border border-gold text-gold px-8 py-4 uppercase tracking-[0.26em] text-[11px] transition-all duration-500"
                >
                  <span className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                  <span className="relative group-hover:text-black transition-colors duration-500">
                    {item.cta}
                  </span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Contact */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-center border-t border-white/10 pt-10"
        >
          <p className="text-white/35 text-[10px] tracking-[0.5em] uppercase mb-4">
            Direct Inquiries
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-white/55 text-sm">
            <a
              href="mailto:leasing@mallofamerica.com"
              className="hover:text-gold transition-colors duration-300"
            >
              leasing@mallofamerica.com
            </a>
            <span className="hidden md:inline text-gold/50">✦</span>
            <a
              href="mailto:partnerships@mallofamerica.com"
              className="hover:text-gold transition-colors duration-300"
            >
              partnerships@mallofamerica.com
            </a>
            <span className="hidden md:inline text-gold/50">✦</span>
            <a
              href="mailto:events@mallofamerica.com"
              className="hover:text-gold transition-colors duration-300"
            >
              events@mallofamerica.com
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTAContact;