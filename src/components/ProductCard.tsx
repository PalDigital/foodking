import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { FoodImage } from './FoodImage';

interface ProductCardProps {
  product: Product;
  layout?: 'grid' | 'list';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, layout = 'grid' }) => {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const wishlisted = isWishlisted(product.id);

  if (layout === 'list') {
    return (
      <article className="group bg-white rounded-2xl border border-black/8 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col sm:flex-row">
        <Link
          to={`/product/${product.slug}`}
          className="relative sm:w-64 md:w-72 aspect-[4/3] sm:aspect-auto shrink-0 bg-[#F7F5F2] overflow-hidden"
        >
          <FoodImage
            src={product.image}
            alt={product.name}
            focalClass={product.focalClass}
            className="w-full h-full group-hover:scale-105 transition-transform duration-300"
          />
          {product.discountPercent > 0 && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#D12525] text-white text-[11px] font-bold tabular-nums tracking-wide">
              -{product.discountPercent}%
            </span>
          )}
        </Link>

        <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-2">
              <div className="flex items-center gap-2 text-xs text-[#6B6B73]">
                <span className="font-semibold text-[#D12525] uppercase tracking-wider">
                  {product.categoryLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#161618] tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-[#FFB936] text-[#FFB936]" aria-hidden="true" />
                  {product.rating.toFixed(1)}
                </span>
                <span className="tabular-nums">({product.reviewCount})</span>
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                  wishlisted
                    ? 'bg-[#D12525]/10 text-[#D12525]'
                    : 'bg-[#F7F5F2] text-[#6B6B73] hover:text-[#D12525]'
                }`}
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} aria-hidden="true" />
              </button>
            </div>

            <Link to={`/product/${product.slug}`}>
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#161618] group-hover:text-[#D12525] transition-colors">
                {product.name}
              </h3>
            </Link>
            <p className="mt-2 text-sm text-[#6B6B73] leading-relaxed max-w-xl">
              {product.shortDescription}
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-black/6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-baseline gap-2.5">
              <span className="text-xl font-bold text-[#161618] tabular-nums">₹{product.price}</span>
              {product.originalPrice > product.price && (
                <span className="text-sm text-[#6B6B73] line-through tabular-nums">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              <Link
                to={`/product/${product.slug}`}
                className="px-4 py-2.5 rounded-lg border border-black/15 text-xs font-bold uppercase tracking-wide text-[#161618] hover:bg-[#F7F5F2] transition-colors"
              >
                Details
              </Link>
              <button
                type="button"
                onClick={() => addToCart(product)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D12525] hover:bg-[#B01C1C] text-white text-xs font-bold uppercase tracking-wide transition-colors"
              >
                <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-white rounded-2xl border border-black/8 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 overflow-hidden flex flex-col">
      <div className="relative aspect-[4/3] bg-[#F7F5F2] overflow-hidden">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <FoodImage
            src={product.image}
            alt={product.name}
            focalClass={product.focalClass}
            className="w-full h-full group-hover:scale-105 transition-transform duration-300"
          />
        </Link>
        {product.discountPercent > 0 && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#D12525] text-white text-[11px] font-bold tabular-nums tracking-wide">
            -{product.discountPercent}%
          </span>
        )}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-3 right-3 w-9 h-9 rounded-lg flex items-center justify-center backdrop-blur-sm transition-colors ${
            wishlisted
              ? 'bg-[#D12525] text-white'
              : 'bg-white/90 text-[#161618] hover:text-[#D12525]'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} aria-hidden="true" />
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center gap-2 text-xs text-[#6B6B73] mb-1.5">
          <span className="font-semibold text-[#D12525] uppercase tracking-wider">
            {product.categoryLabel}
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#161618] tabular-nums">
            <Star className="w-3.5 h-3.5 fill-[#FFB936] text-[#FFB936]" aria-hidden="true" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link to={`/product/${product.slug}`}>
          <h3 className="font-display text-[22px] font-bold uppercase tracking-tight text-[#161618] group-hover:text-[#D12525] transition-colors leading-tight">
            {product.name}
          </h3>
        </Link>

        <p className="mt-2 text-sm text-[#6B6B73] line-clamp-2 leading-relaxed flex-1">
          {product.shortDescription}
        </p>

        <div className="mt-4 pt-4 border-t border-black/6 flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-[#161618] tabular-nums">₹{product.price}</span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-[#6B6B73] line-through tabular-nums">
                ₹{product.originalPrice}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#161618] hover:bg-[#D12525] text-white text-xs font-bold uppercase tracking-wide transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
};
