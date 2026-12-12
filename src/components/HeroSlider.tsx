import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/catalog';
import { FoodImage } from './FoodImage';

export const HeroSlider: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section className="relative bg-[#161618] text-white overflow-hidden">
      {/* Subtle decorative culinary line-art SVGs */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-10 w-64 h-64 text-white/[0.04]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="100" cy="100" r="82" stroke="currentColor" strokeWidth="2" strokeDasharray="8 8" />
        <path d="M55 125C75 75 125 75 145 125" stroke="currentColor" strokeWidth="2" />
      </svg>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 right-12 w-56 h-56 text-[#FFB936]/[0.06]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path d="M30 100H170M100 30V170" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
        <circle cx="100" cy="100" r="64" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Copy Column */}
          <div className="lg:col-span-6 relative z-10">
            <p className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#FFB936] mb-3">
              {current.kicker} · {current.subheadline}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[66px] font-extrabold uppercase tracking-tight leading-[0.98] text-white [text-wrap:balance] max-w-xl">
              {current.headline}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/75 leading-relaxed max-w-xl">
              {current.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={current.categoryTarget}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#D12525] hover:bg-[#B01C1C] text-white text-sm font-bold tracking-wide uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB936]"
              >
                Order Now
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border border-white/25 hover:border-white hover:bg-white/10 text-white text-sm font-bold tracking-wide uppercase transition-colors"
              >
                Explore Menu
              </Link>
            </div>

            {/* Slide Controls & Highlight Price */}
            <div className="mt-10 pt-6 border-t border-white/12 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-white/55 uppercase tracking-wider font-semibold">
                  Featured Special
                </p>
                <p className="text-sm font-semibold text-white mt-0.5">
                  {current.highlightLabel} —{' '}
                  <span className="text-[#FFB936] font-bold tabular-nums">{current.highlightPrice}</span>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous slide"
                  className="w-10 h-10 rounded-lg border border-white/20 hover:border-white/50 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <div className="flex items-center gap-1.5 px-2">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Go to slide ${idx + 1}: ${slide.subheadline}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeIndex ? 'w-7 bg-[#D12525]' : 'w-2 bg-white/30 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next slide"
                  className="w-10 h-10 rounded-lg border border-white/20 hover:border-white/50 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Media Column */}
          <div className="lg:col-span-6 relative">
            <div className="aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-[#222225]">
              <FoodImage
                key={current.id}
                src={current.image}
                alt={current.subheadline}
                className="w-full h-full transition-opacity duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
