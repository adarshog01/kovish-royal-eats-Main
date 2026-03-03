import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const CartDrawer = () => {
  const { state, dispatch, subtotal, totalItems } = useCart();

  if (!state.isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[100]"
        onClick={() => dispatch({ type: 'SET_CART_OPEN', open: false })}
      />

      {/* Drawer */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed top-0 right-0 h-full w-full max-w-md bg-card border-l border-border/50 z-[101] flex flex-col rounded-l-3xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border/50">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" />
            <h2 className="font-display text-xl font-bold text-foreground">Your Cart</h2>
            <span className="text-muted-foreground text-sm">({totalItems})</span>
          </div>
          <button
            onClick={() => dispatch({ type: 'SET_CART_OPEN', open: false })}
            className="p-2 rounded-full hover:bg-muted transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {state.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="w-12 h-12 text-muted-foreground/30 mb-3" />
              <p className="text-muted-foreground font-body">Your cart is empty</p>
              <Link
                to="/menu"
                onClick={() => dispatch({ type: 'SET_CART_OPEN', open: false })}
                className="text-primary text-sm mt-2 hover:underline"
              >
                Browse menu →
              </Link>
            </div>
          ) : (
            <AnimatePresence>
              {state.items.map(item => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-secondary/50 rounded-2xl p-4 flex items-center gap-3"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={item.type === 'veg' ? 'veg-badge' : 'nonveg-badge'} style={{ width: 10, height: 10 }} />
                      <p className="font-body font-medium text-sm text-foreground truncate">{item.name}</p>
                    </div>
                    <p className="text-primary font-semibold text-sm">₹{item.price * item.quantity}</p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => dispatch({ type: 'UPDATE_QUANTITY', id: item.id, quantity: item.quantity - 1 })}
                      className="w-7 h-7 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-5 text-center text-sm font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => dispatch({ type: 'ADD_ITEM', item })}
                      className="w-7 h-7 rounded-full gold-gradient flex items-center justify-center text-primary-foreground"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <button
                    onClick={() => dispatch({ type: 'REMOVE_ITEM', id: item.id })}
                    className="p-1.5 rounded-full hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        {/* Footer */}
        {state.items.length > 0 && (
          <div className="border-t border-border/50 p-5 space-y-4">
            {/* Summary */}
            <div className="space-y-2 text-sm font-body">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-foreground font-bold text-base pt-2 border-t border-border/30">
                <span>Total</span>
                <span className="text-primary">₹{subtotal}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              onClick={() => dispatch({ type: 'SET_CART_OPEN', open: false })}
            >
              <Button variant="gold" size="lg" className="w-full">
                Proceed to Checkout
              </Button>
            </Link>
          </div>
        )}
      </motion.div>
    </>
  );
};

export default CartDrawer;