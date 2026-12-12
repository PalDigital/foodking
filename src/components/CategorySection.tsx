import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { FoodImage } from './FoodImage';

export const CategorySection: React.FC = () => {
  return (
    <section className="py-16 lg:py-20 bg-[#F7F5F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D12525] mb-2">
              Browse By Craving
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold uppercase tracking-tight text-[#161618] [text-wrap:balance]">
              Popular Food Items
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#161618] hover:text-[#D12525] transition-colors whitespace-nowrap shrink-0"
          >
            View All Categories
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={`/shop?category=${category.slug}`}
              className="group bg-white rounded-2xl p-3.5 text-center border border-black/5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col items-center"
            >
              <div className="w-full aspect-square rounded-xl overflow-hidden bg-[#F7F5F2] mb-3">
                <FoodImage
                  src={category.image}
                  alt={category.name}
                  focalClass={category.focalClass}
                  className="w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-display text-lg font-bold uppercase tracking-tight text-[#161618] group-hover:text-[#D12525] transition-colors">
                {category.name}
              </h3>
              <p className="text-xs text-[#6B6B73] tabular-nums mt-0.5">
                {category.itemCount} items
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
