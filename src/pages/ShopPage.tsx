import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Heart, LayoutGrid, List, Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { PageBanner } from '../components/PageBanner';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  defaultView?: 'grid' | 'list';
}

export const ShopPage: React.FC<ShopPageProps> = ({ defaultView = 'grid' }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { wishlist } = useStore();

  const initialCategory = searchParams.get('category') || 'all';
  const initialQuery = searchParams.get('q') || '';
  const initialWishlistOnly = searchParams.get('wishlist') === '1';

  const [viewMode, setViewMode] = useState<'grid' | 'list'>(defaultView);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [vegOnly, setVegOnly] = useState(false);

  const selectedCategory = initialCategory;
  const searchQuery = initialQuery;
  const wishlistOnly = initialWishlistOnly;

  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (wishlistOnly && !wishlist.includes(p.id)) return false;
      if (vegOnly && !p.isVegetarian) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.categoryLabel.toLowerCase().includes(q) &&
        !p.shortDescription.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [selectedCategory, searchQuery, wishlistOnly, wishlist, vegOnly, sortBy]);

  return (
    <>
      <PageBanner
        title={wishlistOnly ? 'Your Saved Wishlist' : 'Order Fresh Food Online'}
        subtitle="Explore handcrafted burgers, 24-hour buttermilk fried chicken, stone-baked pizzas, and shareable combos."
        breadcrumb={wishlistOnly ? 'Wishlist' : viewMode === 'list' ? 'Shop List' : 'Shop'}
      />

      <section className="py-12 lg:py-16 bg-[#F7F5F2] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter & Controls Bar */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-black/8 shadow-sm mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Search + Dietary + Wishlist */}
              <div className="flex flex-wrap items-center gap-3 flex-1">
                <div className="relative flex-1 min-w-[220px] max-w-sm">
                  <Search
                    className="w-4 h-4 text-[#6B6B73] absolute left-3.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => updateParam('q', e.target.value || null)}
                    placeholder="Search dishes..."
                    aria-label="Search dishes"
                    className="w-full pl-10 pr-8 py-2.5 rounded-lg border border-black/15 text-sm text-[#161618] focus:outline-none focus:border-[#D12525]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => updateParam('q', null)}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B6B73] hover:text-[#161618]"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setVegOnly((prev) => !prev)}
                  className={`px-3.5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wide border transition-colors ${
                    vegOnly
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-[#F7F5F2] text-[#161618] border-black/10 hover:bg-black/5'
                  }`}
                >
                  Veg Only
                </button>

                <button
                  type="button"
                  onClick={() => updateParam('wishlist', wishlistOnly ? null : '1')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wide border transition-colors ${
                    wishlistOnly
                      ? 'bg-[#D12525] text-white border-[#D12525]'
                      : 'bg-[#F7F5F2] text-[#161618] border-black/10 hover:bg-black/5'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${wishlistOnly ? 'fill-current' : ''}`} aria-hidden="true" />
                  Wishlist ({wishlist.length})
                </button>
              </div>

              {/* Sort & Grid/List View Toggle */}
              <div className="flex items-center justify-between sm:justify-end gap-3">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#6B6B73]" aria-hidden="true" />
                  <select
                    value={sortBy}
                    onChange={(e) =>
                      setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc' | 'rating')
                    }
                    aria-label="Sort products"
                    className="px-3 py-2 rounded-lg border border-black/15 bg-white text-xs font-semibold text-[#161618] focus:outline-none focus:border-[#D12525]"
                  >
                    <option value="featured">Featured First</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                  </select>
                </div>

                <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F7F5F2] border border-black/8">
                  <Link
                    to={`/shop${searchParams.toString() ? `?${searchParams.toString()}` : ''}`}
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                    className={`p-2 rounded-md transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-white text-[#D12525] shadow-sm'
                        : 'text-[#6B6B73] hover:text-[#161618]'
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/shop-list${searchParams.toString() ? `?${searchParams.toString()}` : ''}`}
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                    className={`p-2 rounded-md transition-colors ${
                      viewMode === 'list'
                        ? 'bg-white text-[#D12525] shadow-sm'
                        : 'text-[#6B6B73] hover:text-[#161618]'
                    }`}
                  >
                    <List className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Category Tabs */}
            <div className="mt-4 pt-4 border-t border-black/8 flex items-center gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => updateParam('category', 'all')}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wide whitespace-nowrap shrink-0 transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-[#161618] text-white'
                    : 'bg-[#F7F5F2] text-[#161618] hover:bg-black/10'
                }`}
              >
                All Items ({PRODUCTS.length})
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => updateParam('category', cat.slug)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wide whitespace-nowrap shrink-0 transition-colors ${
                    selectedCategory === cat.slug
                      ? 'bg-[#D12525] text-white'
                      : 'bg-[#F7F5F2] text-[#161618] hover:bg-black/10'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Results Summary */}
          <div className="flex items-center justify-between mb-6 text-sm text-[#6B6B73]">
            <p>
              Showing <strong className="text-[#161618] tabular-nums">{filteredProducts.length}</strong>{' '}
              {filteredProducts.length === 1 ? 'dish' : 'dishes'}
            </p>
            {(selectedCategory !== 'all' || searchQuery || wishlistOnly || vegOnly) && (
              <button
                type="button"
                onClick={() => {
                  setVegOnly(false);
                  setSearchParams(new URLSearchParams());
                }}
                className="text-xs font-bold text-[#D12525] hover:underline"
              >
                Reset All Filters
              </button>
            )}
          </div>

          {/* Product Grid / List */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-black/8">
              <h2 className="font-display text-3xl font-bold uppercase text-[#161618] mb-2">
                No Matching Dishes Found
              </h2>
              <p className="text-sm text-[#6B6B73] max-w-md mx-auto mb-6">
                {wishlistOnly
                  ? 'Your wishlist is currently empty. Save your favorite burgers, chicken, or pizzas using the heart icon.'
                  : 'Try clearing your active filters or switching categories to discover fresh items from our kitchen.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setVegOnly(false);
                  setSearchParams(new URLSearchParams());
                }}
                className="px-6 py-3 rounded-lg bg-[#D12525] hover:bg-[#B01C1C] text-white text-sm font-bold uppercase tracking-wide transition-colors"
              >
                Browse Full Menu
              </button>
            </div>
          ) : viewMode === 'list' ? (
            <div className="space-y-5">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} layout="list" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} layout="grid" />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
