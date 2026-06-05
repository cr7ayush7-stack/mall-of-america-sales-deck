import { motion } from "framer-motion";

const diningCategories = [
  {
    title: "Fine Dining",
    description: "Award-winning chefs and elevated experiences",
    count: "12",
    label: "Signature Restaurants",
  },
  {
    title: "Global Cuisine",
    description: "From authentic Italian to contemporary Asian",
    count: "30+",
    label: "International Concepts",
  },
  {
    title: "Cafés & Lounges",
    description: "Premium coffee, artisan pastries, craft cocktails",
    count: "20+",
    label: "Boutique Cafés",
  },
  {
    title: "Food Hall",
    description: "Curated culinary collective under one roof",
    count: "15",
    label: "Chef-Driven Stalls",
  },
];

const Dining = () => {
  return (
    <section id="dining" className="relative min-h-screen bg-background py-32 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-24 max-w-4xl mx-auto"
        >
          <p className="text-gold tracking-[0.4em] uppercase text-xs mb-6">
            Culinary Excellence
          </p>
          <h2 className="text-4xl md:text-6xl font-heading mb-6 leading-tight">
            Dining as <span className="italic text-gold">Destination</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
            Food is no longer an afterthought — it's the reason guests stay longer, 
            return more often, and spend more freely.
          </p>
        </motion.div>

        {/* Split Layout - Image + Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          
          {/* Left - Large Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative aspect-[4/5] overflow-hidden group"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
              style={{ 
                backgroundImage: `url(https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=1200)`
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">
                Featured
              </p>
              <h3 className="text-3xl md:text-4xl font-heading">
                The Grand Food Hall
              </h3>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="space-y-8"
          >
            <div>
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">
                A Culinary Journey
              </p>
              <h3 className="text-3xl md:text-5xl font-heading mb-6 leading-tight">
                Where flavor meets <span className="italic text-gold">experience</span>
              </h3>
              <p className="text-white/70 text-lg leading-relaxed">
                Our dining ecosystem features over 50 restaurants spanning every cuisine, 
                price point, and occasion — from grab-and-go to Michelin-mentored fine dining. 
                Each venue is carefully curated to elevate the visitor journey.
              </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-6 py-8 border-y border-white/10">
              <div>
                <div className="text-3xl md:text-4xl font-heading text-gold mb-2">50+</div>
                <p className="text-white/60 text-xs tracking-widest uppercase">Restaurants</p>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-heading text-gold mb-2">25M</div>
                <p className="text-white/60 text-xs tracking-widest uppercase">Diners/Year</p>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-heading text-gold mb-2">$45</div>
                <p className="text-white/60 text-xs tracking-widest uppercase">Avg. Ticket</p>
              </div>
            </div>

            <button className="group relative overflow-hidden bg-transparent border border-gold text-gold px-10 py-4 uppercase tracking-[0.3em] text-xs transition-all duration-500">
  <span className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
  <span className="relative group-hover:text-black transition-colors duration-500">
    F&B Leasing Opportunities
  </span>
</button>
          </motion.div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {diningCategories.map((cat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="border border-white/10 p-8 hover:border-gold/50 transition-all duration-300 group cursor-pointer"
            >
              <div className="text-4xl font-heading text-gold mb-2">{cat.count}</div>
              <p className="text-white/40 text-xs tracking-widest uppercase mb-4">
                {cat.label}
              </p>
              <h4 className="text-xl font-heading mb-3 group-hover:text-gold transition-colors">
                {cat.title}
              </h4>
              <p className="text-white/60 text-sm leading-relaxed">
                {cat.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Dining;