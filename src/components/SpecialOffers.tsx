import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { IMAGES, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { FoodImage } from './FoodImage';

export const SpecialOffers: React.FC = () => {
  const { addToCart, openCart } = useStore();
  const navigate = useNavigate();

  const familyCombo = PRODUCTS.find((p) => p.slug === 'family-food-combo');
  const burgerItem = PRODUCTS.find((p) => p.slug === 'classic-beef-burger');

  const handleOrderCombo = () => {
    if (familyCombo) {
      addToCart(familyCombo);
      openCart();
    } else {
      navigate('/shop?category=food-combos');
    }
  };

  return (
    <section className="py-16 lg:py-20 bg-[#F7F5F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D12525] mb-2">
            Limited Kitchen Combos
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold uppercase tracking-tight text-[#161618] [text-wrap:balance]">
            Trending Food Combo Offers – Up to 20% OFF
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Primary Large Promo Banner */}
          <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-[#161618] text-white min-h-[380px] flex flex-col justify-end">
            <FoodImage
              src={IMAGES.familyCombo}
              alt="Family Food Combo Feast"
              className="absolute inset-0 w-full h-full opacity-85"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15"
              aria-hidden="true"
            />
            <div className="relative z-10 p-7 sm:p-9 max-w-xl">
              <span className="inline-block px-3 py-1 rounded bg-[#D12525] text-white text-xs font-bold uppercase tracking-wider mb-3">
                Save 20% · ₹1,199
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
                Weekend Family Feast Box
              </h3>
              <p className="mt-2 text-sm sm:text-base text-white/80 leading-relaxed">
                6-Piece Crispy Fried Chicken bucket, 2 Gourmet Burgers, Medium Wood-Fired Pizza, large fries, and 3 chilled craft sodas.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleOrderCombo}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#FFB936] hover:bg-[#F58220] text-[#161618] text-sm font-bold uppercase tracking-wide transition-colors"
                >
                  Order Now
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <Link
                  to="/product/family-food-combo"
                  className="inline-flex items-center px-5 py-3 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-semibold transition-colors"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>

          {/* Two Stacked Promotional Banners */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative flex-1 rounded-2xl overflow-hidden bg-[#161618] text-white min-h-[190px] flex flex-col justify-end">
              <FoodImage
                src={IMAGES.burger}
                alt="Double Smash Burger Meal"
                className="absolute inset-0 w-full h-full opacity-80"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 p-6 sm:p-7 max-w-sm">
                <span className="inline-block px-2.5 py-0.5 rounded bg-[#F58220] text-white text-[11px] font-bold uppercase tracking-wider mb-2">
                  20% OFF Today
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white">
                  Double Smash Burger Deal
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-white/75">
                  Cast-iron seared cheddar burger with rosemary fries — ₹279.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (burgerItem) {
                      addToCart(burgerItem);
                      openCart();
                    }
                  }}
                  className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#D12525] hover:bg-[#B01C1C] text-white text-xs font-bold uppercase tracking-wide transition-colors"
                >
                  Order Now <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 rounded-2xl overflow-hidden bg-[#161618] text-white min-h-[190px] flex flex-col justify-end">
              <FoodImage
                src={IMAGES.pizza}
                alt="Wood-Fired Pizza Duo"
                className="absolute inset-0 w-full h-full opacity-80"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 p-6 sm:p-7 max-w-sm">
                <span className="inline-block px-2.5 py-0.5 rounded bg-[#D12525] text-white text-[11px] font-bold uppercase tracking-wider mb-2">
                  18% OFF Combos
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white">
                  Wood-Fired Sourdough Pies
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-white/75">
                  Use code <strong className="text-[#FFB936]">KING20</strong> at checkout for 20% off any order.
                </p>
                <Link
                  to="/shop?category=pizza"
                  className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-[#161618] hover:bg-[#FFB936] text-xs font-bold uppercase tracking-wide transition-colors"
                >
                  Order Now <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
