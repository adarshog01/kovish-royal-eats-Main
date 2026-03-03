import HeroSection from '@/components/HeroSection';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const featuredCategories = [
  { name: 'Paneer Rolls', emoji: '🌯', desc: 'Royal paneer wraps with rich spices' },
  { name: 'Burgers', emoji: '🍔', desc: 'Crispy patties, loaded with flavour' },
  { name: 'Cold Coffee', emoji: '🥤', desc: 'Chilled premium coffee blends' },
  { name: 'Mojitos', emoji: '🍹', desc: 'Refreshing fruit mojitos' },
];

const Index = () => {
  return (
    <div>
      <HeroSection />

      {/* Featured Categories */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-primary text-sm tracking-[0.2em] uppercase font-body mb-2">Our Specialties</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
              Curated for <span className="gold-gradient-text">Royalty</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {featuredCategories.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to="/menu" className="block group">
                  <div className="bg-card rounded-3xl border border-border/50 p-6 sm:p-8 text-center hover:border-primary/40 hover:shadow-gold transition-all duration-500 group-hover:-translate-y-1">
                    <span className="text-4xl sm:text-5xl block mb-4">{cat.emoji}</span>
                    <h3 className="font-display text-base sm:text-lg font-semibold text-foreground mb-1">{cat.name}</h3>
                    <p className="text-muted-foreground text-xs sm:text-sm font-body">{cat.desc}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Legacy of Royal Taste */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-3xl border border-border/50 overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-8 sm:p-12 flex flex-col justify-center">
                <p className="text-primary text-sm tracking-[0.2em] uppercase font-body mb-3">Our Story</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4">
                  Legacy of <span className="gold-gradient-text">Royal Taste</span>
                </h2>
                <p className="text-muted-foreground font-body text-sm sm:text-base leading-relaxed mb-6">
                  Born in the heart of Sonipat, Kovish brings you the authentic flavours of Indian street food, 
                  crafted with premium ingredients and served with royal elegance. Every bite is a celebration 
                  of tradition, passion, and the art of flavour.
                </p>
                <Link to="/menu">
                  <Button variant="gold" size="lg" className="rounded-full w-fit">
                    Explore Our Menu
                  </Button>
                </Link>
              </div>
              <div className="bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center p-8 sm:p-12">
                <div className="text-center">
                  <span className="text-7xl sm:text-8xl block mb-4">👑</span>
                  <p className="font-display text-xl sm:text-2xl font-bold gold-gradient-text">Taste the Royal</p>
                  <p className="font-display text-xl sm:text-2xl font-bold gold-gradient-text">Street Flavours</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
