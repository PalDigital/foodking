import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const TestimonialsSection: React.FC = () => {
  const { testimonials } = useStore();
  const [index, setIndex] = useState(0);

  const visibleCount = testimonials.length;
  const active = testimonials[index % visibleCount];
  const secondary = testimonials[(index + 1) % visibleCount];

  const handlePrev = () => setIndex((prev) => (prev - 1 + visibleCount) % visibleCount);
  const handleNext = () => setIndex((prev) => (prev + 1) % visibleCount);

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D12525] mb-2">
              Guest Stories
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#161618] [text-wrap:balance]">
              What Our Diners Say
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-lg border border-black/15 hover:bg-[#F7F5F2] flex items-center justify-center text-[#161618] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-lg border border-black/15 hover:bg-[#F7F5F2] flex items-center justify-center text-[#161618] transition-colors"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <Link
              to="/testimonials"
              className="ml-2 text-sm font-bold text-[#D12525] hover:underline whitespace-nowrap"
            >
              All Reviews
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[active, secondary].map((item, idx) => (
            <article
              key={`${item.id}-${idx}`}
              className="p-7 sm:p-8 rounded-2xl bg-[#F7F5F2] border border-black/5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-1" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, s) => (
                      <Star
                        key={s}
                        className="w-4 h-4 fill-[#FFB936] text-[#FFB936]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-[#D12525]/25" aria-hidden="true" />
                </div>

                <p className="text-base sm:text-lg text-[#1A1A1A] leading-relaxed font-medium">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-black/8 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-[#161618] text-[#FFB936] font-display text-lg font-bold flex items-center justify-center shrink-0">
                    {item.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#161618]">{item.name}</p>
                    <p className="text-xs text-[#6B6B73]">{item.designation}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#D12525]">{item.orderedItem}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
