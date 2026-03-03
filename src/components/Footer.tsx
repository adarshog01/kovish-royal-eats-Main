import { Phone, MapPin } from 'lucide-react';
import { PHONE_NUMBER, WHATSAPP_URL } from '@/lib/order-utils';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border/50 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl font-bold gold-gradient-text mb-3">KOVISH</h3>
            <p className="text-muted-foreground text-sm font-body leading-relaxed">
              Taste the Royal Street Flavours. Premium Indian street food delivered to your doorstep in Sonipat, Haryana.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display text-lg font-semibold text-foreground mb-3">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-muted-foreground text-sm hover:text-primary transition-colors">Home</Link>
              <Link to="/menu" className="text-muted-foreground text-sm hover:text-primary transition-colors">Menu</Link>
              <Link to="/checkout" className="text-muted-foreground text-sm hover:text-primary transition-colors">Checkout</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold text-foreground mb-3">Contact</h4>
            <div className="flex flex-col gap-3">
              <a href={`tel:${PHONE_NUMBER}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Phone className="w-4 h-4 text-primary" />
                {PHONE_NUMBER}
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                💬 WhatsApp Order
              </a>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                Sonipat, Haryana, India
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border/50 mt-8 pt-6 text-center">
          <p className="text-muted-foreground text-xs font-body">
            © {new Date().getFullYear()} Kovish. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
