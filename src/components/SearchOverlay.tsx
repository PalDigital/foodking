import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { FoodImage } from './FoodImage';

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!isSearchOpen) setQuery('');
  }, [isSearchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) {
        closeSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, closeSearch]);

  if (!isSearchOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.categoryLabel.toLowerCase().includes(trimmed) ||
          p.shortDescription.toLowerCase().includes(trimmed)
      ).slice(0, 6)
    : PRODUCTS.filter((p) => p.featured).slice(0, 4);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    closeSearch();
    navigate(trimmed ? `/shop?q=${encodeURIComponent(query.trim())}` : '/shop');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search Menu"
    >
      <div className="fixed inset-0 bg-black/60 backdrop-blur-[2px]" onClick={closeSearch} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-black/10">
        <form onSubmit={handleSubmit} className="flex items-center gap-3 px-5 py-4 border-b border-black/8">
          <Search className="w-5 h-5 text-[#D12525] shrink-0" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search burgers, crispy chicken, pizza, combos..."
            className="flex-1 text-base text-[#161618] placeholder:text-[#6B6B73] focus:outline-none"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#6B6B73] hover:bg-[#F7F5F2]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>

        <div className="p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B6B73]">
              {trimmed ? `Matching Dishes (${matches.length})` : 'Popular Searches'}
            </p>
            <Link
              to={trimmed ? `/shop?q=${encodeURIComponent(query.trim())}` : '/shop'}
              onClick={closeSearch}
              className="text-xs font-semibold text-[#D12525] hover:underline inline-flex items-center gap-1"
            >
              View All Results <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {matches.length === 0 ? (
            <p className="text-sm text-[#6B6B73] py-6 text-center">
              No dishes matched &ldquo;{query}&rdquo;. Try searching pizza, burger, chicken, or pasta.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {matches.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.slug}`}
                  onClick={closeSearch}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#F7F5F2] transition-colors"
                >
                  <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-[#F7F5F2]">
                    <FoodImage
                      src={product.image}
                      alt={product.name}
                      focalClass={product.focalClass}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-[#161618] truncate">{product.name}</p>
                    <p className="text-xs text-[#6B6B73]">
                      {product.categoryLabel} · <span className="font-semibold text-[#D12525] tabular-nums">₹{product.price}</span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="mt-4 pt-4 border-t border-black/8 flex flex-wrap gap-2">
            {CATEGORIES.slice(0, 6).map((cat) => (
              <Link
                key={cat.id}
                to={`/shop?category=${cat.slug}`}
                onClick={closeSearch}
                className="px-3 py-1.5 rounded-lg bg-[#F7F5F2] hover:bg-[#D12525] hover:text-white text-xs font-semibold text-[#1A1A1A] transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
