import { motion } from "framer-motion";

const luxuryBrands = [
  "LOUIS VUITTON",
  "GUCCI",
  "TIFFANY & CO.",
  "BURBERRY",
  "COACH",
  "MICHAEL KORS",
  "KATE SPADE",
  "MONTBLANC",
];

const luxuryFeatures = [
  {
    title: "Private Shopping Suites",
    description:
      "Dedicated VIP experiences with personal stylists and curated selections.",
  },
  {
    title: "Concierge Services",
    description:
      "White-glove service for every luxury client from arrival to departure.",
  },
  {
    title: "Valet & Premium Parking",
    description:
      "Exclusive access for high-value patrons, premium guests, and brand VIPs.",
  },
];

const Luxury = () => {
  return (
    <section id="luxury" className="relative min-h-screen bg-[#0A0A0A] overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(/luxury-bg.jpg)`,
        }}
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "rgba(0, 0, 0, 0.82)" }}
      />

      {/* Cinematic fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/30 to-black/90" />

      {/* Soft ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[240px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
        {/* Header — no box, no border */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-24 border-0 outline-none shadow-none bg-transparent"
        >
          <p className="text-gold tracking-[0.4em] uppercase text-xs mb-6">
            The Luxury Wing
          </p>

          <h2 className="text-5xl md:text-7xl font-heading mb-8 leading-tight text-white">
            An Address of <span className="italic text-gold">Distinction</span>
          </h2>

          <div className="w-24 h-[1px] bg-gold mx-auto mb-8" />

          <p className="text-white/60 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-light">
            A curated collection of the world's most coveted luxury maisons,
            housed within an architecturally distinct wing designed for the
            discerning shopper.
          </p>
        </motion.div>

        {/* Featured Maisons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-28"
        >
          <p className="text-center text-gold text-[0.65rem] tracking-[0.4em] uppercase mb-14">
            Featured Maisons
          </p>

          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-x-10 gap-y-10">
            {luxuryBrands.map((brand, index) => (
              <motion.div
                key={brand}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group text-center"
              >
                <div className="w-12 h-[1px] bg-gold/30 mx-auto mb-4 group-hover:w-16 group-hover:bg-gold/60 transition-all duration-500" />

                <span className="block text-white/75 text-[0.75rem] font-light tracking-[0.25em] uppercase transition-all duration-500 group-hover:text-gold group-hover:tracking-[0.32em]">
                  {brand}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-12 mb-24">
          {luxuryFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.14 }}
              className="text-center md:text-left"
            >
              <div className="w-12 h-[1px] bg-gold mb-6 mx-auto md:mx-0" />

              <h3 className="text-2xl font-heading mb-3 text-gold">
                {feature.title}
              </h3>

              <p className="text-white/60 leading-relaxed font-light">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA — outline only */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.25 }}
          className="text-center"
        >
          <p className="text-white/40 text-[10px] tracking-[0.5em] uppercase mb-8">
            Luxury Leasing Opportunities Available
          </p>

          <button className="group relative overflow-hidden bg-transparent border border-gold text-gold px-12 py-4 uppercase tracking-[0.3em] text-xs transition-all duration-500">
  <span className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
  <span className="relative group-hover:text-black transition-colors duration-500">
    Request Private Tour
  </span>
</button>
        </motion.div>
      </div>
    </section>
  );
};

export default Luxury;