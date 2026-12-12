import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Check,
  Clock,
  Flame,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { PageBanner } from '../components/PageBanner';
import { FoodImage } from '../components/FoodImage';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted, openCart } = useStore();

  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
  const [selectedPortion, setSelectedPortion] = useState(product.portions[0] || 'Standard');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'ingredients'>('description');

  useEffect(() => {
    setSelectedPortion(product.portions[0] || 'Standard');
    setQuantity(1);
  }, [product]);

  const wishlisted = isWishlisted(product.id);
  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.featured)
  ).slice(0, 4);

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedPortion);
    navigate('/checkout');
  };

  return (
    <>
      <PageBanner
        title={product.name}
        subtitle={`${product.categoryLabel} · Prepared Fresh in ${product.prepTime}`}
        breadcrumb={product.name}
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Gallery Column */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#F7F5F2] border border-black/8 shadow-sm">
                <FoodImage
                  src={product.image}
                  alt={product.name}
                  focalClass={product.focalClass}
                  className="w-full h-full"
                />
                {product.discountPercent > 0 && (
                  <span className="absolute top-4 left-4 px-3 py-1 rounded bg-[#D12525] text-white text-xs font-bold tabular-nums uppercase">
                    Save {product.discountPercent}%
                  </span>
                )}
              </div>
            </div>

            {/* Contiguous Purchase Module */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#6B6B73] mb-3">
                <Link
                  to={`/shop?category=${product.category}`}
                  className="font-bold text-[#D12525] uppercase tracking-wider hover:underline"
                >
                  {product.categoryLabel}
                </Link>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-bold text-[#161618] tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-[#FFB936] text-[#FFB936]" aria-hidden="true" />
                  {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                </span>
                <span aria-hidden="true">·</span>
                <span>{product.isVegetarian ? 'Vegetarian' : 'Non-Vegetarian'}</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-[#161618]">
                {product.name}
              </h2>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-[#D12525] tabular-nums">
                  ₹{product.price}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-lg text-[#6B6B73] line-through tabular-nums">
                    ₹{product.originalPrice}
                  </span>
                )}
              </div>

              <p className="mt-4 text-base text-[#52525B] leading-relaxed">
                {product.shortDescription}
              </p>

              {/* Quick Specs */}
              <div className="mt-6 grid grid-cols-3 gap-3 py-4 border-y border-black/8">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B6B73]">
                    Prep Time
                  </p>
                  <p className="text-sm font-bold text-[#161618] mt-0.5 inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#D12525]" aria-hidden="true" />
                    {product.prepTime}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B6B73]">
                    Energy
                  </p>
                  <p className="text-sm font-bold text-[#161618] mt-0.5 tabular-nums">
                    {product.calories}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B6B73]">
                    Spice Level
                  </p>
                  <p className="text-sm font-bold text-[#161618] mt-0.5 inline-flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-[#F58220]" aria-hidden="true" />
                    {product.spiceLevel}
                  </p>
                </div>
              </div>

              {/* Portion Selector */}
              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#161618] mb-2.5">
                  Select Portion / Size
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.portions.map((portion) => (
                    <button
                      key={portion}
                      type="button"
                      onClick={() => setSelectedPortion(portion)}
                      className={`px-4 py-2.5 rounded-lg text-xs font-bold transition-colors border ${
                        selectedPortion === portion
                          ? 'bg-[#161618] text-white border-[#161618]'
                          : 'bg-[#F7F5F2] text-[#161618] border-black/10 hover:border-black/30'
                      }`}
                    >
                      {portion}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity & Purchase CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center border border-black/15 rounded-lg h-12 bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-full flex items-center justify-center text-[#161618] hover:bg-[#F7F5F2]"
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="w-10 text-center text-sm font-bold tabular-nums text-[#161618]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-11 h-full flex items-center justify-center text-[#161618] hover:bg-[#F7F5F2]"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(product, quantity, selectedPortion);
                    openCart();
                  }}
                  className="flex-1 min-w-[160px] h-12 px-6 rounded-lg bg-[#D12525] hover:bg-[#B01C1C] text-white text-sm font-bold uppercase tracking-wide inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                  Add to Cart
                </button>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="h-12 px-6 rounded-lg bg-[#161618] hover:bg-black text-white text-sm font-bold uppercase tracking-wide transition-colors"
                >
                  Buy Now
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  className={`w-12 h-12 rounded-lg border flex items-center justify-center transition-colors ${
                    wishlisted
                      ? 'bg-[#D12525]/10 border-[#D12525] text-[#D12525]'
                      : 'border-black/15 text-[#161618] hover:border-[#D12525]'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs text-[#6B6B73]">
                <ShieldCheck className="w-4 h-4 text-[#D12525]" aria-hidden="true" />
                <span>Free express delivery on orders above ₹499 · Hygienically sealed packaging</span>
              </div>
            </div>
          </div>

          {/* Description & Ingredients Tabs */}
          <div className="mt-14 pt-10 border-t border-black/8">
            <div className="flex items-center gap-6 border-b border-black/10 mb-6">
              <button
                type="button"
                onClick={() => setActiveTab('description')}
                className={`pb-3 text-sm font-bold uppercase tracking-wide border-b-2 transition-colors ${
                  activeTab === 'description'
                    ? 'border-[#D12525] text-[#D12525]'
                    : 'border-transparent text-[#6B6B73] hover:text-[#161618]'
                }`}
              >
                Chef&rsquo;s Notes
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('ingredients')}
                className={`pb-3 text-sm font-bold uppercase tracking-wide border-b-2 transition-colors ${
                  activeTab === 'ingredients'
                    ? 'border-[#D12525] text-[#D12525]'
                    : 'border-transparent text-[#6B6B73] hover:text-[#161618]'
                }`}
              >
                Key Ingredients ({product.ingredients.length})
              </button>
            </div>

            {activeTab === 'description' ? (
              <p className="text-base text-[#52525B] leading-relaxed max-w-3xl">
                {product.fullDescription}
              </p>
            ) : (
              <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-w-3xl">
                {product.ingredients.map((ing) => (
                  <li
                    key={ing}
                    className="flex items-center gap-2.5 p-3 rounded-lg bg-[#F7F5F2] text-sm font-medium text-[#161618]"
                  >
                    <Check className="w-4 h-4 text-[#D12525] shrink-0" aria-hidden="true" />
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Related Products */}
          <div className="mt-16 pt-12 border-t border-black/8">
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#161618] mb-8">
              Pairs Well With
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
