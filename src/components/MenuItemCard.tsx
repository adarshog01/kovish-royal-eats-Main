import { Plus, Minus } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import type { MenuItem as MenuItemType } from '@/lib/menu-data';
import { motion } from 'framer-motion';

interface MenuItemCardProps {
  item: MenuItemType;
  index: number;
}

const MenuItemCard = ({ item, index }: MenuItemCardProps) => {
  const { state, dispatch } = useCart();
  const cartItem = state.items.find(i => i.id === item.id);
  const qty = cartItem?.quantity || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.4 }}
      className="group bg-card rounded-2xl border border-border/50 p-4 flex items-center justify-between gap-4 hover:border-primary/30 hover:shadow-gold transition-all duration-300"
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className={item.type === 'veg' ? 'veg-badge' : 'nonveg-badge'} />
          <h3 className="font-body font-semibold text-sm text-foreground truncate">
            {item.name}
          </h3>
        </div>
        <p className="text-primary font-semibold font-body text-base">₹{item.price}</p>
      </div>

      <div className="flex items-center gap-2">
        {qty > 0 ? (
          <div className="flex items-center gap-2 bg-muted rounded-full px-1 py-1">
            <button
              onClick={() => dispatch({ type: 'UPDATE_QUANTITY', id: item.id, quantity: qty - 1 })}
              className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-6 text-center font-semibold text-sm text-foreground">{qty}</span>
            <button
              onClick={() => dispatch({ type: 'ADD_ITEM', item })}
              className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center text-primary-foreground hover:shadow-gold transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => dispatch({ type: 'ADD_ITEM', item })}
            className="px-4 py-2 rounded-full border border-primary/40 text-primary text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            ADD
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default MenuItemCard;
