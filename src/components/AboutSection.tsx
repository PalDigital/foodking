import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, HeartHandshake, Utensils } from 'lucide-react';
import { IMAGES } from '../data/catalog';
import { FoodImage } from './FoodImage';

export const AboutSection: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-[#F7F5F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Image Column */}
          <div className="lg:col-span-6 relative">
            <div className="h-full min-h-[340px] rounded-2xl overflow-hidden shadow-lg">
              <FoodImage
                src={IMAGES.pastaGrilled}
                alt="FoodKing chef-crafted grilled chicken and creamy pasta"
                className="w-full h-full"
              />
            </div>
            <div className="absolute bottom-5 left-5 bg-[#161618] text-white px-5 py-4 rounded-xl shadow-xl">
              <p className="font-display text-3xl font-extrabold text-[#FFB936] leading-none tabular-nums">
                15+ Years
              </p>
              <p className="text-xs text-white/80 font-medium mt-1">
                Of Flame-Grilled Culinary Craft
              </p>
            </div>
          </div>

          {/* Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D12525] mb-2">
              About Our Kitchen
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold uppercase tracking-tight leading-[1.04] text-[#161618] [text-wrap:balance]">
              Where Quality Meets Excellent Service.
            </h2>
            <p className="mt-4 text-base text-[#52525B] leading-relaxed">
              Founded with a single conviction—that fast comfort food deserves honest kitchen craft—FoodKing combines open-flame grilling, hand-stretched sourdough, and warm neighborhood hospitality under one roof.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-5 rounded-xl bg-white border border-black/6">
                <Utensils className="w-6 h-6 text-[#D12525] mb-3" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold uppercase text-[#161618]">
                  Super Quality Food
                </h3>
                <p className="mt-1.5 text-sm text-[#6B6B73] leading-relaxed">
                  Zero frozen patties, small-batch sauces simmered daily, and crisp cold-pressed oils.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white border border-black/6">
                <HeartHandshake className="w-6 h-6 text-[#F58220] mb-3" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold uppercase text-[#161618]">
                  Excellent Service
                </h3>
                <p className="mt-1.5 text-sm text-[#6B6B73] leading-relaxed">
                  Seamless table reservations, attentive dining hosts, and tracked 30-minute delivery.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-6">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#D12525] hover:bg-[#B01C1C] text-white text-sm font-bold uppercase tracking-wide transition-colors"
              >
                Learn More
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#161618]">
                <CheckCircle2 className="w-4 h-4 text-[#D12525]" aria-hidden="true" />
                100% Fresh To Order Guarantee
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
