import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, ShoppingBag, Star } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { PageBanner } from '../components/PageBanner';
import { FoodImage } from '../components/FoodImage';

export const MenuPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { addToCart, openCart } = useStore();

  const items =
    selectedCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <>
      <PageBanner
        title="Our Food Menu"
        subtitle="Prepared daily from scratch using 48-hour sourdough, fresh herb brines, and prime cuts."
        breadcrumb="Food Menu"
      />

      <section className="py-12 lg:py-16 bg-[#F7F5F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Strip */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wide transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#D12525] text-white'
                  : 'bg-white text-[#161618] border border-black/10 hover:bg-black/5'
              }`}
            >
              Full Menu
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wide transition-colors ${
                  selectedCategory === cat.slug
                    ? 'bg-[#D12525] text-white'
                    : 'bg-white text-[#161618] border border-black/10 hover:bg-black/5'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Restaurant Menu Two-Column Board */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {items.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl p-5 border border-black/8 flex gap-4 sm:gap-5 items-center hover:shadow-md transition-shadow"
              >
                <Link
                  to={`/product/${product.slug}`}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-[#F7F5F2] shrink-0"
                >
                  <FoodImage
                    src={product.image}
                    alt={product.name}
                    focalClass={product.focalClass}
                    className="w-full h-full"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 text-[11px] font-semibold text-[#6B6B73] mb-0.5">
                        <span className="text-[#D12525] uppercase">{product.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.prepTime}</span>
                        {product.spiceLevel !== 'None' && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-0.5 text-[#F58220]">
                              <Flame className="w-3 h-3" aria-hidden="true" />
                              {product.spiceLevel}
                            </span>
                          </>
                        )}
                      </div>
                      <Link
                        to={`/product/${product.slug}`}
                        className="font-display text-2xl font-bold uppercase text-[#161618] hover:text-[#D12525] transition-colors"
                      >
                        {product.name}
                      </Link>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-lg font-extrabold text-[#D12525] tabular-nums">
                        ₹{product.price}
                      </span>
                      {product.originalPrice > product.price && (
                        <p className="text-xs text-[#6B6B73] line-through tabular-nums">
                          ₹{product.originalPrice}
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="mt-1.5 text-xs sm:text-sm text-[#6B6B73] line-clamp-2">
                    {product.shortDescription}
                  </p>

                  <div className="mt-3 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#161618] tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-[#FFB936] text-[#FFB936]" aria-hidden="true" />
                      {product.rating.toFixed(1)} ({product.reviewCount})
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        addToCart(product);
                        openCart();
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#161618] hover:bg-[#D12525] text-white text-xs font-bold uppercase tracking-wide transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                      Order
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
