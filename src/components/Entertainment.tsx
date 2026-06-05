import { motion } from "framer-motion";

const entertainmentItems = [
  {
    title: "Nickelodeon Universe",
    description:
      "A fully indoor theme park featuring roller coasters, family rides, and year-round traffic-driving entertainment.",
    image:
      "https://images.pexels.com/photos/2263436/pexels-photo-2263436.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    title: "SEA LIFE Aquarium",
    description:
      "Immersive underwater experiences that extend visitor dwell time and diversify the destination beyond retail.",
    image: "/ent-aquarium.jpg",
  },
  {
    title: "FlyOver America",
    description:
      "A cinematic flight simulation attraction that transforms entertainment into a premium destination moment.",
    image: "/ent-flyover.jpg",
  },
  {
    title: "Indoor Mini Golf",
    description:
      "Interactive family-friendly programming that adds repeatable social engagement and multi-generational appeal.",
    image: "/ent-golf.jpg",
  },
  {
    title: "Comedy Club & Live Shows",
    description:
      "Flexible entertainment programming that supports evening traffic, partnerships, and branded event moments.",
    image:
      "https://images.pexels.com/photos/713149/pexels-photo-713149.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    title: "Zip Line Attraction",
    description:
      "High-visibility thrill experiences that turn the property into a memorable, shareable destination platform.",
    image: "/ent-zipline.jpg",
  },
];

const Entertainment = () => {
  return (
    <section id="entertainment" className="relative min-h-screen bg-[#0A0A0A] overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.pexels.com/photos/573552/pexels-photo-573552.jpeg?auto=compress&cs=tinysrgb&w=1920)",
        }}
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "rgba(0, 0, 0, 0.78)" }}
      />

      {/* Cinematic fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/40 to-black/90" />

      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[260px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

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
            Attractions & Entertainment
          </p>

          <h2 className="text-5xl md:text-7xl font-heading mb-8 leading-tight text-white">
            Entertainment at a{" "}
            <span className="italic text-gold">Global Scale</span>
          </h2>

          <div className="w-24 h-[1px] bg-gold mx-auto mb-8" />

          <p className="text-white/60 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-light">
            From adrenaline-driven attractions to immersive family experiences,
            Mall of America transforms foot traffic into extended stay, repeat
            visitation, and brand-worthy moments at every turn.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mb-24">
          {entertainmentItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.08 }}
              className="group relative overflow-hidden border border-white/10 bg-white/[0.02] min-h-[420px]"
            >
              {/* Card image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${item.image})` }}
              />

              {/* Card overlays */}
              <div className="absolute inset-0 bg-black/55 group-hover:bg-black/50 transition-all duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

              {/* Gold top line */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gold/40" />

              {/* Content */}
              <div className="relative z-10 flex flex-col justify-end h-full p-8">
                <div className="w-12 h-[1px] bg-gold mb-6 group-hover:w-16 transition-all duration-500" />

                <h3 className="text-2xl md:text-3xl font-heading text-white mb-4">
                  {item.title}
                </h3>

                <p className="text-white/65 leading-relaxed font-light text-sm md:text-base">
                  {item.description}
                </p>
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
          className="text-center"
        >
          <p className="text-white/40 text-[10px] tracking-[0.5em] uppercase mb-8">
            Entertainment Partnerships & Venue Opportunities
          </p>

          <button className="group relative overflow-hidden bg-transparent border border-gold text-gold px-12 py-4 uppercase tracking-[0.3em] text-xs transition-all duration-500">
            <span className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            <span className="relative group-hover:text-black transition-colors duration-500">
              Explore Opportunities
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Entertainment;