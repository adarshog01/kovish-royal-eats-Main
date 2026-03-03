import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { useCart } from '@/contexts/CartContext';
import { allSectors, getDeliveryCharge } from '@/lib/delivery-zones';
import { applyCoupon, generateOrderId, PHONE_NUMBER } from '@/lib/order-utils';
import { openRazorpayCheckout } from '@/lib/razorpay';
import { supabase } from '@/lib/supabase';
import { Phone, MapPin } from 'lucide-react';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { state, subtotal, dispatch } = useCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [landmark, setLandmark] = useState('');
  const [sector, setSector] = useState<string | null>(null);
  const [couponCode, setCouponCode] = useState('');
  const [couponResult, setCouponResult] = useState<{valid: boolean;discount: number;} | null>(null);
  const [loading, setLoading] = useState(false);
  const [locationConfirmed, setLocationConfirmed] = useState(false);

  const deliveryCharge = sector ? getDeliveryCharge(sector) : 0;
  const discount = couponResult?.valid ? couponResult.discount : 0;
  const total = subtotal - discount + deliveryCharge;

  const canPay = name && phone && address && sector && state.items.length > 0 && locationConfirmed;

  const handleApplyCoupon = () => {
    setCouponResult(applyCoupon(couponCode, subtotal));
  };

  const handlePay = async () => {
    if (!canPay) return;
    setLoading(true);

    const orderId = generateOrderId();

    openRazorpayCheckout({
      amount: total,
      orderId,
      customerName: name,
      phone,
      onSuccess: async (paymentId) => {
        const orderData = {
          order_id: orderId,
          order_date: new Date().toISOString(),
          sector: sector,
          customer_name: name,
          phone_no: phone,
          address: address,
          landmark: landmark || null,
          items: JSON.stringify(state.items.map((i) => ({ name: i.name, qty: i.quantity, price: i.price }))),
          subtotal: subtotal,
          discount: discount,
          delivery: deliveryCharge,
          total: total,
          payment_id: paymentId
        };

        console.log('Inserting order into Supabase:', orderData);

        const { error } = await supabase.from('Orders').insert([orderData]);

        if (error) {
          console.error('Supabase Insert Error:', error);
          alert('Order saved but database insert failed. Please contact support with Payment ID: ' + paymentId);
        } else {
          console.log('Order inserted successfully');
        }

        dispatch({ type: 'CLEAR_CART' });
        navigate('/success', {
          state: { orderId, sector, deliveryCharge, total, paymentId }
        });
      },
      onFailure: () => {
        setLoading(false);
      }
    });
  };

  return (
    <div className="py-8 sm:py-12 px-4">
      <div className="container mx-auto max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-primary text-sm tracking-[0.2em] uppercase font-body mb-2 text-center">Checkout</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-8 text-center">
            Complete Your <span className="gold-gradient-text">Order</span>
          </h1>
        </motion.div>

        {state.items.length === 0 ?
        <div className="text-center py-20">
            <p className="text-muted-foreground font-body">Your cart is empty. Add items from the menu first.</p>
          </div> :

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6">
          
            {/* Order Items */}
            <div className="bg-card rounded-2xl border border-border/50 p-5">
              <h3 className="font-display text-lg font-semibold mb-4">Order Items</h3>
              <div className="space-y-2">
                {state.items.map((item) =>
              <div key={item.id} className="flex justify-between text-sm font-body">
                    <span className="text-foreground">
                      <span className={item.type === 'veg' ? 'veg-badge' : 'nonveg-badge'} style={{ width: 8, height: 8, display: 'inline-block', marginRight: 6 }} />
                      {item.name} × {item.quantity}
                    </span>
                    <span className="text-primary">₹{item.price * item.quantity}</span>
                  </div>
              )}
              </div>
            </div>

            {/* Delivery Details */}
            <div className="bg-card rounded-2xl border border-border/50 p-5 space-y-4">
              <h3 className="font-display text-lg font-semibold">Delivery Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                type="text"
                placeholder="Full Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-input border border-border/50 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
              
                <input
                type="tel"
                placeholder="Phone Number *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="bg-input border border-border/50 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
              
              </div>
              <input
              type="text"
              placeholder="Full Address *"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full bg-input border border-border/50 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
            
              <input
              type="text"
              placeholder="Landmark (optional)"
              value={landmark}
              onChange={(e) => setLandmark(e.target.value)}
              className="w-full bg-input border border-border/50 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
            

              {/* Sector */}
              <div>
                <label className="text-sm font-body text-muted-foreground mb-2 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  Delivery Sector *
                </label>
                <select
                value={sector ?? ''}
                onChange={(e) => setSector(e.target.value || null)}
                className="w-full bg-input border border-border/50 rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none">
                
                  <option value="">Select Sector</option>
                  {allSectors.map((s) =>
                <option key={s} value={s}>Sector {s}</option>
                )}
                </select>
              </div>
            </div>

            {/* Confirm Location Section */}
            <div className="bg-accent/30 rounded-2xl border border-primary/20 p-5 space-y-4">
              <h3 className="font-display text-lg font-semibold flex items-center gap-2">
                <Phone className="w-5 h-5 text-primary" />
                Confirm Your Location
              </h3>
              <p className="text-sm font-body text-muted-foreground">
                Please call to confirm your exact delivery location before payment.
              </p>
              <a

              className="inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-xl text-sm font-bold font-body transition-colors"
              style={{ background: '#25D366', color: 'white' }} href="tel:8353964663">
              
                <Phone className="w-4 h-4" />
                Call +91 83539 64663
              </a>
              <div className="flex items-center gap-3 pt-1">
                <Checkbox
                id="location-confirmed"
                checked={locationConfirmed}
                onCheckedChange={(checked) => setLocationConfirmed(checked === true)} />
              
                <label htmlFor="location-confirmed" className="text-sm font-body text-foreground cursor-pointer">
                  I have called and confirmed my delivery location
                </label>
              </div>
            </div>

            {/* Coupon */}
            <div className="bg-card rounded-2xl border border-border/50 p-5">
              <h3 className="font-display text-lg font-semibold mb-3">Coupon Code</h3>
              <div className="flex gap-2">
                <input
                type="text"
                placeholder="Enter coupon"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="flex-1 bg-input border border-border/50 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
              
                <Button variant="outline" onClick={handleApplyCoupon} className="rounded-xl">Apply</Button>
              </div>
              {couponResult &&
            <p className={`text-xs mt-2 font-body ${couponResult.valid ? 'text-green-400' : 'text-destructive'}`}>
                  {couponResult.valid ? `✅ 10% off! You save ₹${couponResult.discount}` : '❌ Invalid coupon'}
                </p>
            }
            </div>

            {/* Summary */}
            <div className="bg-card rounded-2xl border border-border/50 p-5 space-y-3">
              <h3 className="font-display text-lg font-semibold">Order Summary</h3>
              <div className="space-y-2 text-sm font-body">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span><span>₹{subtotal}</span>
                </div>
                {discount > 0 &&
              <div className="flex justify-between text-green-400">
                    <span>Discount (SECTOR14)</span><span>-₹{discount}</span>
                  </div>
              }
                <div className="flex justify-between text-muted-foreground">
                  <span>Delivery {sector ? `(Sector ${sector})` : ''}</span>
                  <span>{sector ? `₹${deliveryCharge}` : '—'}</span>
                </div>
                <div className="flex justify-between text-foreground font-bold text-lg pt-3 border-t border-border/30">
                  <span>Total</span>
                  <span className="text-primary">₹{total}</span>
                </div>
              </div>
            </div>

            {/* Pay */}
            <div className="flex flex-col gap-3">
              <Button
              variant="gold"
              size="xl"
              className="w-full"
              disabled={!canPay || loading}
              onClick={handlePay}>
              
                {loading ? 'Processing...' : `Pay ₹${total} Now`}
              </Button>
              {!sector &&
            <p className="text-xs text-muted-foreground text-center font-body">
                  Please select a delivery sector to enable payment
                </p>
            }
              {sector && !locationConfirmed &&
            <p className="text-xs text-muted-foreground text-center font-body">
                  Please confirm your delivery location by calling and checking the box above
                </p>
            }
            </div>

            {/* Phone */}
            <div className="text-center pb-8">
              <a href={`tel:${PHONE_NUMBER}`} className="text-sm text-muted-foreground hover:text-primary font-body transition-colors">
                <Phone className="w-3.5 h-3.5 inline mr-1" />
                Need help? Call {PHONE_NUMBER}
              </a>
            </div>
          </motion.div>
        }
      </div>
    </div>);

};

export default CheckoutPage;