import { motion } from 'framer-motion';

interface VegToggleProps {
  mode: 'veg' | 'nonveg';
  onChange: (mode: 'veg' | 'nonveg') => void;
}

const VegToggle = ({ mode, onChange }: VegToggleProps) => {
  return (
    <div className="inline-flex items-center rounded-full bg-card border border-border/50 p-1 gap-1">
      <button
        onClick={() => onChange('veg')}
        className={`relative px-6 py-2.5 rounded-full text-sm font-semibold font-body transition-all duration-300 ${
          mode === 'veg'
            ? 'text-primary-foreground'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        {mode === 'veg' && (
          <motion.div
            layoutId="vegToggle"
            className="absolute inset-0 rounded-full"
            style={{ background: 'hsl(120, 55%, 38%)' }}
            transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
          />
        )}
        <span className="relative z-10 flex items-center gap-2">
          🥬 VEG
        </span>
      </button>
      <button
        onClick={() => onChange('nonveg')}
        className={`relative px-6 py-2.5 rounded-full text-sm font-semibold font-body transition-all duration-300 ${
          mode === 'nonveg'
            ? 'text-primary-foreground'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        {mode === 'nonveg' && (
          <motion.div
            layoutId="vegToggle"
            className="absolute inset-0 rounded-full"
            style={{ background: 'hsl(0, 65%, 42%)' }}
            transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
          />
        )}
        <span className="relative z-10 flex items-center gap-2">
          🍗 NON-VEG
        </span>
      </button>
    </div>
  );
};

export default VegToggle;
