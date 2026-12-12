import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Flame,
  Heart,
  Menu,
  Phone,
  Search,
  ShieldCheck,
  ShoppingBag,
  Truck,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Food Menu', to: '/menu' },
  { label: 'About Us', to: '/about' },
  { label: 'Chefs', to: '/chefs' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export const Header: React.FC = () => {
  const { cartCount, wishlist, openCart, openSearch } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-black/8">
      {/* Slim Top Announcement Bar (hidden on small mobile to preserve viewport budget) */}
      <div className="hidden sm:block bg-[#161618] text-white/90 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 truncate">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FFB936]" aria-hidden="true" />
              Secure Contactless Food Delivery
            </span>
            <span className="hidden md:inline text-white/30" aria-hidden="true">
              |
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 whitespace-nowrap">
              <Phone className="w-3.5 h-3.5 text-[#D12525]" aria-hidden="true" />
              +91 80 4120 7788
            </span>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <Link
              to="/track-order"
              className="inline-flex items-center gap-1.5 text-white hover:text-[#FFB936] transition-colors whitespace-nowrap font-medium"
            >
              <Truck className="w-3.5 h-3.5 text-[#FFB936]" aria-hidden="true" />
              Track Your Order
            </Link>
            <span className="hidden md:inline text-white/30" aria-hidden="true">
              |
            </span>
            <Link
              to="/reservation"
              className="hidden md:inline text-white/80 hover:text-white transition-colors whitespace-nowrap"
            >
              Book a Table
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[74px] flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D12525] rounded"
          aria-label="FoodKing Home"
        >
          <span className="w-9 h-9 rounded-lg bg-[#D12525] text-white flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="font-display text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#161618] uppercase leading-none">
            Food<span className="text-[#D12525]">King</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden xl:flex items-center gap-7" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-sm font-semibold whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
                  isActive
                    ? 'text-[#D12525] border-[#D12525]'
                    : 'text-[#1A1A1A] border-transparent hover:text-[#D12525]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search menu"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-[#1A1A1A] hover:bg-[#F7F5F2] hover:text-[#D12525] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D12525]"
          >
            <Search className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>

          <Link
            to="/shop?wishlist=1"
            aria-label={`Wishlist (${wishlist.length} items)`}
            className="relative w-10 h-10 rounded-lg flex items-center justify-center text-[#1A1A1A] hover:bg-[#F7F5F2] hover:text-[#D12525] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D12525]"
          >
            <Heart className="w-[18px] h-[18px]" aria-hidden="true" />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F58220] text-white text-[10px] font-bold tabular-nums flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Shopping cart (${cartCount} items)`}
            className="relative w-10 h-10 rounded-lg flex items-center justify-center text-[#1A1A1A] hover:bg-[#F7F5F2] hover:text-[#D12525] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D12525]"
          >
            <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
            <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D12525] text-white text-[10px] font-bold tabular-nums flex items-center justify-center">
              {cartCount}
            </span>
          </button>

          <Link
            to="/shop"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#D12525] hover:bg-[#B01C1C] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D12525] focus-visible:ring-offset-2"
          >
            Order Now
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="xl:hidden w-10 h-10 rounded-lg flex items-center justify-center text-[#1A1A1A] hover:bg-[#F7F5F2] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-black/8 bg-white">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#D12525]/10 text-[#D12525]'
                      : 'text-[#1A1A1A] hover:bg-[#F7F5F2]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-2 pt-3 border-t border-black/8 grid grid-cols-2 gap-2">
              <Link
                to="/track-order"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg bg-[#F7F5F2] text-[#1A1A1A] text-xs font-semibold text-center"
              >
                Track Order
              </Link>
              <Link
                to="/reservation"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg bg-[#161618] text-white text-xs font-semibold text-center"
              >
                Book Table
              </Link>
            </div>
            <Link
              to="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 px-4 py-3 rounded-lg bg-[#D12525] text-white text-sm font-semibold text-center"
            >
              Order Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
