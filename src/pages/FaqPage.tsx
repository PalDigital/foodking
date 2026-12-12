import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Search } from 'lucide-react';
import { FAQS } from '../data/catalog';
import { PageBanner } from '../components/PageBanner';

export const FaqPage: React.FC = () => {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');

  const categories = ['All', 'Ordering', 'Delivery', 'Dining & Bookings', 'Payments'];

  const filtered = FAQS.filter((item) => {
    if (category !== 'All' && item.category !== category) return false;
    if (
      query.trim() &&
      !item.question.toLowerCase().includes(query.toLowerCase()) &&
      !item.answer.toLowerCase().includes(query.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <>
      <PageBanner
        title="Frequently Asked Questions"
        subtitle="Answers on delivery times, promo codes, table reservations, and payment methods."
        breadcrumb="FAQs"
      />

      <section className="py-12 lg:py-16 bg-[#F7F5F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 space-y-4">
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#6B6B73] absolute left-4 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions..."
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-black/10 text-sm focus:outline-none focus:border-[#D12525]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wide transition-colors ${
                    category === cat
                      ? 'bg-[#D12525] text-white'
                      : 'bg-white text-[#161618] border border-black/10 hover:bg-black/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filtered.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-xl border border-black/8 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4"
                  >
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#D12525] block mb-0.5">
                        {faq.category}
                      </span>
                      <span className="text-base font-bold text-[#161618]">{faq.question}</span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#6B6B73] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#D12525]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm text-[#52525B] leading-relaxed border-t border-black/5">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 p-6 rounded-2xl bg-[#161618] text-white flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold uppercase">Still Have A Question?</h2>
              <p className="text-xs sm:text-sm text-white/70">
                Contact our support desk directly for assistance with orders or group catering.
              </p>
            </div>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-lg bg-[#D12525] hover:bg-[#B01C1C] text-white text-xs font-bold uppercase tracking-wide whitespace-nowrap shrink-0 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
