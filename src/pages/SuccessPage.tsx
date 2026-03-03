import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Button } from '@/components/ui/button';
import { CheckCircle, Phone } from 'lucide-react';
import { PHONE_NUMBER, WHATSAPP_URL } from '@/lib/order-utils';

const SuccessPage = () => {
  const location = useLocation();
  const orderData = location.state as {
    orderId: string;
    sector: number;
    deliveryCharge: number;
    total: number;
    paymentId: string;
  } | null;

  useEffect(() => {
    // Fire confetti
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#C5A040', '#E8D5A0', '#8B6914'],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#C5A040', '#E8D5A0', '#8B6914'],
      });

      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, []);

  return (
    <div className="py-16 px-4 min-h-[70vh] flex items-center">
      <div className="container mx-auto max-w-lg text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', bounce: 0.5 }}
          className="w-20 h-20 rounded-full gold-gradient mx-auto flex items-center justify-center mb-6"
        >
          <CheckCircle className="w-10 h-10 text-primary-foreground" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3"
        >
          Order <span className="gold-gradient-text">Confirmed!</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-muted-foreground font-body mb-8"
        >
          Thank you for ordering with Kovish! 🎉
        </motion.p>

        {orderData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-card rounded-2xl border border-border/50 p-6 text-left space-y-3 mb-8"
          >
            <div className="flex justify-between text-sm font-body">
              <span className="text-muted-foreground">Order ID</span>
              <span className="text-primary font-bold">{orderData.orderId}</span>
            </div>
            <div className="flex justify-between text-sm font-body">
              <span className="text-muted-foreground">Sector</span>
              <span className="text-foreground">Sector {orderData.sector}</span>
            </div>
            <div className="flex justify-between text-sm font-body">
              <span className="text-muted-foreground">Delivery Charge</span>
              <span className="text-foreground">₹{orderData.deliveryCharge}</span>
            </div>
            <div className="flex justify-between text-sm font-body">
              <span className="text-muted-foreground">Payment ID</span>
              <span className="text-foreground text-xs">{orderData.paymentId}</span>
            </div>
            <div className="flex justify-between font-body font-bold text-base pt-3 border-t border-border/30">
              <span className="text-foreground">Total Paid</span>
              <span className="text-primary">₹{orderData.total}</span>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <Link to="/menu">
            <Button variant="gold" size="lg">Order Again</Button>
          </Link>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="lg">💬 WhatsApp Us</Button>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-8"
        >
          <a href={`tel:${PHONE_NUMBER}`} className="text-sm text-muted-foreground hover:text-primary font-body transition-colors">
            <Phone className="w-3.5 h-3.5 inline mr-1" />
            Call {PHONE_NUMBER} for updates
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default SuccessPage;
