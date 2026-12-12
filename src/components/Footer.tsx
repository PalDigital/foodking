import React from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  Facebook,
  Flame,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#161618] text-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: Brand & Socials */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <span className="w-9 h-9 rounded-lg bg-[#D12525] text-white flex items-center justify-center">
                <Flame className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="font-display text-2xl font-extrabold tracking-tight text-white uppercase">
                Food<span className="text-[#D12525]">King</span>
              </span>
            </Link>
            <p className="text-sm text-white/65 leading-relaxed mb-6">
              Crafted daily in open-flame kitchens using 24-hour buttermilk marinades, 48-hour sourdough, and fresh seasonal produce delivered piping hot.
            </p>
            <div className="flex items-center gap-2.5">
              {[
                { Icon: Facebook, label: 'Facebook', to: '/about' },
                { Icon: Instagram, label: 'Instagram', to: '/gallery' },
                { Icon: Twitter, label: 'Twitter', to: '/blog' },
                { Icon: Youtube, label: 'YouTube', to: '/chefs' },
              ].map(({ Icon, label, to }) => (
                <Link
                  key={label}
                  to={to}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/8 hover:bg-[#D12525] text-white flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-display text-xl font-bold text-white uppercase tracking-wide mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Food Menu', to: '/menu' },
                { label: 'Shop', to: '/shop' },
                { label: 'Our Chefs', to: '/chefs' },
                { label: 'Food Gallery', to: '/gallery' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-white/70 hover:text-[#FFB936] transition-colors inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Customer Support */}
          <div>
            <h3 className="font-display text-xl font-bold text-white uppercase tracking-wide mb-4">
              Customer Support
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Track Order', to: '/track-order' },
                { label: 'Shopping Cart', to: '/cart' },
                { label: 'Wishlist', to: '/shop?wishlist=1' },
                { label: 'Checkout', to: '/checkout' },
                { label: 'Table Reservation', to: '/reservation' },
                { label: 'Guest Reviews', to: '/testimonials' },
                { label: 'FAQs', to: '/faq' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-white/70 hover:text-[#FFB936] transition-colors inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="font-display text-xl font-bold text-white uppercase tracking-wide mb-4">
              Contact Information
            </h3>
            <ul className="space-y-3.5 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D12525] shrink-0 mt-1" aria-hidden="true" />
                <span>482 Culinary Avenue, 100 Feet Road, Indiranagar, Bengaluru 560038</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#D12525] shrink-0" aria-hidden="true" />
                <a href="mailto:hello@foodking.in" className="hover:text-white transition-colors">
                  hello@foodking.in
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D12525] shrink-0" aria-hidden="true" />
                <a href="tel:+918041207788" className="hover:text-white transition-colors tabular-nums">
                  +91 80 4120 7788
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#FFB936] shrink-0 mt-1" aria-hidden="true" />
                <span>Mon – Sun: 11:00 AM – 11:30 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Payment Strip */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>© {new Date().getFullYear()} FoodKing Kitchens Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-2.5 flex-wrap justify-center">
            <span className="text-white/45 mr-1">Accepted Payments:</span>
            {['UPI', 'VISA', 'Mastercard', 'RuPay', 'COD'].map((method) => (
              <span
                key={method}
                className="px-2.5 py-1 rounded bg-white/8 text-white/85 font-semibold tracking-wide text-[11px]"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
