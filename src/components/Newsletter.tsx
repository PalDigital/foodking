import React, { useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Newsletter: React.FC = () => {
  const { newsletterSubscribed, subscribeNewsletter } = useStore();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    subscribeNewsletter(email.trim());
    setEmail('');
  };

  return (
    <section className="py-14 lg:py-16 bg-[#D12525] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center lg:text-left">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFB936] mb-2">
              Exclusive Combo Alerts
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white [text-wrap:balance]">
              Stay Updated With FoodKing
            </h2>
            <p className="mt-2 text-sm sm:text-base text-white/85">
              Receive seasonal menu drops, weekend family combo codes, and chef tasting invites directly in your inbox.
            </p>
          </div>

          <div className="w-full max-w-md">
            {newsletterSubscribed ? (
              <div className="px-5 py-4 rounded-xl bg-white/15 border border-white/25 flex items-center gap-3 text-sm font-semibold">
                <CheckCircle2 className="w-5 h-5 text-[#FFB936] shrink-0" aria-hidden="true" />
                <span>You are subscribed! Watch your inbox for code KING20.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <Mail
                      className="w-4 h-4 text-[#6B6B73] absolute left-3.5 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      aria-label="Email address"
                      className="w-full pl-10 pr-4 py-3.5 rounded-lg bg-white text-[#161618] placeholder:text-[#6B6B73] text-sm focus:outline-none focus:ring-2 focus:ring-[#FFB936]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3.5 rounded-lg bg-[#161618] hover:bg-black text-white text-sm font-bold uppercase tracking-wide whitespace-nowrap shrink-0 transition-colors"
                  >
                    Subscribe
                  </button>
                </div>
                {error && <p className="mt-2 text-xs text-[#FFB936] font-medium">{error}</p>}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
