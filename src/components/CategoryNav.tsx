import { useState, useEffect } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { motion } from 'framer-motion';

interface CategoryNavProps {
  categories: string[];
  mode: 'veg' | 'nonveg';
}

const categoryIcons: Record<string, string> = {
  'Veg Rolls': '🌯',
  'Egg Rolls': '🥚',
  'Egg Special Rolls': '🍳',
  'Burgers': '🍔',
  'Cold Coffee': '☕',
  'Mojitos': '🍹',
};

const CategoryNav = ({ categories, mode }: CategoryNavProps) => {
  const isMobile = useIsMobile();
  const [active, setActive] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter(e => e.isIntersecting);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-100px 0px -60% 0px', threshold: 0.1 }
    );

    categories.forEach(cat => {
      const el = document.getElementById(cat);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [categories, mode]);

  const scrollTo = (cat: string) => {
    const el = document.getElementById(cat);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (isMobile) {
    return (
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 flex gap-2 bg-card/95 backdrop-blur-md border border-border/50 rounded-full px-3 py-2 shadow-lg"
      >
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => scrollTo(cat)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-body font-medium transition-all duration-300 ${
              active === cat
                ? 'gold-gradient text-primary-foreground shadow-gold'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <span>{categoryIcons[cat] || '📋'}</span>
          </button>
        ))}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="fixed left-4 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3"
    >
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => scrollTo(cat)}
          title={cat}
          className={`group relative w-12 h-12 rounded-full border-2 flex items-center justify-center text-lg transition-all duration-300 ${
            active === cat
              ? 'border-primary gold-gradient shadow-gold scale-110'
              : 'border-primary/30 bg-card hover:border-primary/60 hover:scale-105'
          }`}
        >
          <span>{categoryIcons[cat] || '📋'}</span>
          <span className="absolute left-14 bg-card border border-border/50 rounded-xl px-3 py-1.5 text-xs font-body font-medium text-foreground whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity shadow-lg">
            {cat}
          </span>
        </button>
      ))}
    </motion.div>
  );
};

export default CategoryNav;
