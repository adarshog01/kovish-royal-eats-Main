import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import VegToggle from '@/components/VegToggle';
import MenuItemCard from '@/components/MenuItemCard';
import CategoryNav from '@/components/CategoryNav';
import { menuItems, getCategories, getItemsByCategory } from '@/lib/menu-data';

const MenuPage = () => {
  const [mode, setMode] = useState<'veg' | 'nonveg'>('veg');

  const categories = getCategories(mode);

  return (
    <div className="py-8 sm:py-12 px-4">
      <CategoryNav categories={categories} mode={mode} />
      <div className="container mx-auto max-w-3xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <p className="text-primary text-sm tracking-[0.2em] uppercase font-body mb-2">Our Menu</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Royal <span className="gold-gradient-text">Street Food</span>
          </h1>
          <VegToggle mode={mode} onChange={setMode} />
        </motion.div>

        {/* Categories */}
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-10"
          >
            {categories.map(category => {
              const items = getItemsByCategory(category);
              return (
                <section key={category} id={category} className="scroll-mt-32">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                    <span className="w-8 h-[2px] gold-gradient rounded-full" />
                    {category}
                  </h2>
                  <div className="space-y-2">
                    {items.map((item, i) => (
                      <MenuItemCard key={item.id} item={item} index={i} />
                    ))}
                  </div>
                </section>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MenuPage;
