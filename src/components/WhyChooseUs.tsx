import React from 'react';
import { Award, ChefHat, Leaf, Truck } from 'lucide-react';

const FEATURES = [
  {
    icon: Award,
    title: 'Premium Quality Food',
    description:
      'Every burger, chicken bucket, and sourdough pie is cooked to order—never held under heat lamps.',
  },
  {
    icon: ChefHat,
    title: 'Original Recipes',
    description:
      'Signature 24-hour spiced buttermilk marinades, house pickles, and 48-hour cold-fermented dough.',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description:
      'Thermal breathable boxes keep fried chicken crackling and pizza crusts crisp in under 30 minutes.',
  },
  {
    icon: Leaf,
    title: 'Fresh Ingredients',
    description:
      'Vine-ripened tomatoes, farm mozzarella, and daily baked sesame brioche delivered every morning.',
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D12525] mb-2">
            The FoodKing Standard
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#161618] [text-wrap:balance]">
            Why Guests Choose FoodKing
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="p-6 rounded-2xl bg-[#F7F5F2] border border-black/5 hover:border-[#D12525]/25 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-[#D12525] text-white flex items-center justify-center mb-5">
                <Icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#161618] mb-2">
                {title}
              </h3>
              <p className="text-sm text-[#6B6B73] leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
