import React, { useState } from 'react';
import { Quote, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageBanner } from '../components/PageBanner';

export const TestimonialsPage: React.FC = () => {
  const { testimonials, addTestimonial } = useStore();
  const [name, setName] = useState('');
  const [designation, setDesignation] = useState('');
  const [orderedItem, setOrderedItem] = useState('Classic Beef Burger');
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !quote.trim()) return;
    addTestimonial({
      name: name.trim(),
      designation: designation.trim() || 'FoodKing Guest',
      orderedItem,
      rating,
      quote: quote.trim(),
    });
    setName('');
    setDesignation('');
    setQuote('');
  };

  return (
    <>
      <PageBanner
        title="Guest Testimonials"
        subtitle="Honest reviews from diners who visit our tables and order online every week."
        breadcrumb="Testimonials"
      />

      <section className="py-12 lg:py-16 bg-[#F7F5F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            {testimonials.map((item) => (
              <article
                key={item.id}
                className="p-7 rounded-2xl bg-white border border-black/8 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-[#FFB936] text-[#FFB936]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote className="w-7 h-7 text-[#D12525]/25" aria-hidden="true" />
                  </div>
                  <p className="text-base text-[#1A1A1A] leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
                </div>

                <div className="mt-6 pt-4 border-t border-black/8 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#161618] text-[#FFB936] font-display text-base font-bold flex items-center justify-center">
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

          {/* Submit Review Form */}
          <div className="max-w-2xl mx-auto bg-white rounded-2xl p-6 sm:p-8 border border-black/8 shadow-sm">
            <h2 className="font-display text-3xl font-extrabold uppercase text-[#161618] mb-2">
              Share Your Experience
            </h2>
            <p className="text-sm text-[#6B6B73] mb-6">
              Dined with us recently or ordered online? Add your review to our guest wall.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name *"
                  className="px-4 py-2.5 rounded-lg border border-black/15 text-sm focus:outline-none focus:border-[#D12525]"
                />
                <input
                  type="text"
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                  placeholder="City / Role (e.g. Designer · Bengaluru)"
                  className="px-4 py-2.5 rounded-lg border border-black/15 text-sm focus:outline-none focus:border-[#D12525]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <select
                  value={orderedItem}
                  onChange={(e) => setOrderedItem(e.target.value)}
                  className="px-4 py-2.5 rounded-lg border border-black/15 text-sm bg-white focus:outline-none focus:border-[#D12525]"
                >
                  <option>Classic Beef Burger</option>
                  <option>Crispy Fried Chicken</option>
                  <option>Italian Cheese Pizza</option>
                  <option>Family Food Combo</option>
                  <option>Chicken Pasta</option>
                </select>
                <select
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="px-4 py-2.5 rounded-lg border border-black/15 text-sm bg-white focus:outline-none focus:border-[#D12525]"
                >
                  <option value={5}>5 Stars — Outstanding</option>
                  <option value={4}>4 Stars — Very Good</option>
                  <option value={3}>3 Stars — Good</option>
                </select>
              </div>
              <textarea
                rows={3}
                required
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="Tell us what you enjoyed..."
                className="w-full px-4 py-2.5 rounded-lg border border-black/15 text-sm focus:outline-none focus:border-[#D12525]"
              />
              <button
                type="submit"
                className="px-7 py-3 rounded-lg bg-[#D12525] hover:bg-[#B01C1C] text-white text-sm font-bold uppercase tracking-wide transition-colors"
              >
                Publish Review
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};
