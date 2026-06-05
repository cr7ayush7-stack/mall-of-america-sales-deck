import { motion } from "framer-motion";

const retailCategories = [
  {
    title: "Luxury Flagships",
    description: "Premium brands defining the luxury shopping experience",
    image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&q=80",
    count: "40+ Brands",
  },
  {
    title: "Fashion & Apparel",
    description: "From contemporary designers to iconic global labels",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
    count: "200+ Stores",
  },
  {
    title: "Technology",
    description: "Apple, Microsoft, and the latest in consumer tech",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80",
    count: "30+ Brands",
  },
  {
    title: "Beauty & Wellness",
    description: "Sephora, Lush, and premier beauty destinations",
    image: "https://images.pexels.com/photos/2536965/pexels-photo-2536965.jpeg?auto=compress&cs=tinysrgb&w=800",
    count: "50+ Stores",
  },
  {
    title: "Sports & Outdoor",
    description: "Nike, Adidas, and specialty athletic retailers",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    count: "35+ Brands",
  },
  {
    title: "Pop-Up Experiences",
    description: "Rotating premium activations and limited drops",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
    count: "Year-Round",
  },
];

const Retail = () => {
  return (
    <section id="retail" className="relative min-h-screen bg-background py-32 px-6">
      
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-center mb-20 max-w-4xl mx-auto"
      >
        <p className="text-gold tracking-[0.4em] uppercase text-xs mb-6">
          Retail Excellence
        </p>
        <h2 className="text-4xl md:text-6xl font-heading mb-6 leading-tight">
          Where The World's <span className="italic text-gold">Best Brands</span> Live
        </h2>
        <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
          From global luxury houses to digital-native disruptors, 
          our 520+ retailers create the most diverse shopping ecosystem in North America.
        </p>
      </motion.div>

      {/* Retail Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {retailCategories.map((category, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            className="group relative overflow-hidden bg-neutral-900 cursor-pointer aspect-[4/5]"
          >
            {/* Background Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${category.image})` }}
            />
            
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
            
            {/* Content */}
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <p className="text-gold text-xs tracking-widest uppercase mb-2 opacity-80">
                {category.count}
              </p>
              <h3 className="text-2xl md:text-3xl font-heading mb-2 group-hover:text-gold transition-colors duration-300">
                {category.title}
              </h3>
              <p className="text-white/70 text-sm leading-relaxed transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                {category.description}
              </p>
              
              {/* Gold Line */}
              <div className="w-12 h-[1px] bg-gold mt-4 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
        className="text-center mt-20"
      >
        <p className="text-white/60 text-sm tracking-widest uppercase mb-4">
          Available Leasing Opportunities
        </p>
        <button className="group relative overflow-hidden bg-transparent border border-gold text-gold px-12 py-4 uppercase tracking-[0.3em] text-xs transition-all duration-500">
  <span className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
  <span className="relative group-hover:text-black transition-colors duration-500">
    Inquire About Leasing
  </span>
</button>
      </motion.div>
    </section>
  );
};

export default Retail;