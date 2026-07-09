import React from 'react';
import { Mail, Phone, MapPin, Key, Heart, ShieldCheck, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = React.useState('');
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-400 py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-800" id="app-footer">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Brand column */}
        <div className="md:col-span-4 space-y-4">
          <button onClick={() => onNavigate('home')} className="flex items-center gap-2 text-left focus:outline-hidden cursor-pointer">
            <span className="text-2xl font-display font-bold tracking-tight text-white">
              <span>CAR</span>
              <span className="text-[#01d28e]">BOOK</span>
            </span>
          </button>
          <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
            Premium contactless vehicle rental experiences. Reserve sport models, adventure SUVs, and luxury sedans instantly in major metropolitan airports and downtown hubs.
          </p>
          <div className="flex items-center gap-4 text-xs font-semibold pt-2 text-[#01d28e]">
            <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> Secure Checkout</span>
            <span className="flex items-center gap-1"><HelpCircle className="w-4 h-4" /> 24/7 Helpline</span>
          </div>
        </div>

        {/* Links column */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="text-white font-bold text-sm tracking-widest uppercase font-display">Services</h4>
          <ul className="space-y-2.5 text-sm">
            <li><button onClick={() => onNavigate('fleet')} className="hover:text-white transition-colors cursor-pointer text-left">Our Fleet</button></li>
            <li><button onClick={() => onNavigate('home')} className="hover:text-white transition-colors cursor-pointer text-left">Rent a Car</button></li>
            <li><button onClick={() => onNavigate('bookings')} className="hover:text-white transition-colors cursor-pointer text-left">Active Bookings</button></li>
            <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors cursor-pointer text-left">Office Locations</button></li>
          </ul>
        </div>

        {/* Contact column */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-white font-bold text-sm tracking-widest uppercase font-display">Contact Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#017bfd] shrink-0 mt-0.5" />
              <span>782 Airport Terminal Plaza, Los Angeles, CA 90045</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#017bfd] shrink-0" />
              <span>+1 (800) 555-BOOK</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#017bfd] shrink-0" />
              <span>support@carbook-rentals.com</span>
            </li>
          </ul>
        </div>

        {/* Newsletter column */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-white font-bold text-sm tracking-widest uppercase font-display">Newsletter</h4>
          <p className="text-xs text-gray-400">Subscribe for exclusive flash discounts, road safety guides, and road trip guides.</p>
          
          <form onSubmit={handleSubscribe} className="space-y-2">
            <div className="flex gap-2">
              <input
                type="email"
                required
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full text-xs bg-gray-800 text-white border border-gray-700 focus:border-[#017bfd] focus:outline-hidden py-3 px-4 rounded-xl font-medium transition-colors"
              />
              <button
                type="submit"
                className="bg-[#017bfd] text-white hover:bg-blue-600 px-4 py-3 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer"
              >
                Join
              </button>
            </div>
            {subscribed && (
              <motion.p
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[11px] text-[#01d28e] font-semibold"
              >
                Thank you! You are now subscribed.
              </motion.p>
            )}
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs gap-4">
        <p>© {new Date().getFullYear()} CarBook Rentals Inc. All rights reserved.</p>
        <div className="flex items-center gap-1 text-gray-500">
          <span>Made with</span>
          <Heart className="w-3 h-3 text-red-500 fill-red-500" />
          <span>for premium drivers.</span>
        </div>
      </div>
    </footer>
  );
}
