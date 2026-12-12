import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <>
      <PageBanner
        title="Contact Us"
        subtitle="Questions about catering, bulk party orders, allergens, or feedback? Reach our hospitality desk."
        breadcrumb="Contact"
      />

      <section className="py-12 lg:py-16 bg-[#F7F5F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {[
              {
                Icon: MapPin,
                title: 'Visit Us',
                line1: '482 Culinary Avenue, 100 Feet Road',
                line2: 'Indiranagar, Bengaluru 560038',
              },
              {
                Icon: Phone,
                title: 'Call Us',
                line1: '+91 80 4120 7788',
                line2: '+91 98450 22190 (Catering)',
              },
              {
                Icon: Mail,
                title: 'Email Desk',
                line1: 'hello@foodking.in',
                line2: 'catering@foodking.in',
              },
              {
                Icon: Clock,
                title: 'Open Hours',
                line1: 'Mon – Fri: 11:00 AM – 11:00 PM',
                line2: 'Sat – Sun: 10:30 AM – 11:30 PM',
              },
            ].map(({ Icon, title, line1, line2 }) => (
              <div key={title} className="bg-white rounded-2xl p-6 border border-black/8">
                <div className="w-11 h-11 rounded-xl bg-[#D12525]/10 text-[#D12525] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-xl font-bold uppercase text-[#161618]">{title}</h2>
                <p className="text-sm text-[#52525B] mt-1.5">{line1}</p>
                <p className="text-xs text-[#6B6B73] mt-0.5">{line2}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-black/8">
              <h2 className="font-display text-3xl font-extrabold uppercase text-[#161618] mb-2">
                Send Us A Message
              </h2>
              <p className="text-sm text-[#6B6B73] mb-6">
                Our team responds to all dining and catering inquiries within two business hours.
              </p>

              {sent ? (
                <div className="p-8 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
                  <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto mb-3" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-bold uppercase text-[#161618]">
                    Message Received
                  </h3>
                  <p className="text-sm text-[#52525B] mt-1 mb-5">
                    Thank you for reaching out to FoodKing. A manager will get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="px-5 py-2.5 rounded-lg bg-[#161618] text-white text-xs font-bold uppercase"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name *"
                      className="px-4 py-3 rounded-lg border border-black/15 text-sm focus:outline-none focus:border-[#D12525]"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address *"
                      className="px-4 py-3 rounded-lg border border-black/15 text-sm focus:outline-none focus:border-[#D12525]"
                    />
                  </div>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-black/15 text-sm bg-white focus:outline-none focus:border-[#D12525]"
                  >
                    <option>General Inquiry</option>
                    <option>Party &amp; Corporate Catering</option>
                    <option>Order Support</option>
                    <option>Allergen &amp; Nutrition Question</option>
                  </select>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you today?"
                    className="w-full px-4 py-3 rounded-lg border border-black/15 text-sm focus:outline-none focus:border-[#D12525]"
                  />
                  <button
                    type="submit"
                    className="px-8 py-3.5 rounded-lg bg-[#D12525] hover:bg-[#B01C1C] text-white text-sm font-bold uppercase tracking-wide transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Clean Architectural Location Card */}
            <div className="lg:col-span-5 bg-[#161618] text-white rounded-2xl p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FFB936] mb-2">
                  Flagship Kitchen &amp; Dining
                </p>
                <h2 className="font-display text-3xl font-extrabold uppercase">
                  Indiranagar Kitchen
                </h2>
                <p className="mt-3 text-sm text-white/75 leading-relaxed">
                  Located two blocks north of the 100 Feet Road junction with dedicated curbside pickup lanes for online orders and valet parking for dine-in guests.
                </p>
              </div>

              <div className="my-6 p-5 rounded-xl bg-white/[0.06] border border-white/10">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 150"
                  className="w-full h-36 text-white/25"
                  fill="none"
                >
                  <path d="M10 45H310M10 105H310M85 10V140M215 10V140" stroke="currentColor" strokeWidth="2" />
                  <circle cx="150" cy="75" r="16" fill="#D12525" />
                  <circle cx="150" cy="75" r="6" fill="#FFB936" />
                </svg>
                <p className="text-xs text-white/80 font-semibold mt-2">
                  FoodKing Flagship · 100 Feet Road, Indiranagar
                </p>
              </div>

              <div className="text-xs text-white/65">
                Delivery radius: 8 km around Indiranagar, Koramangala, Domlur, and Ulsoor.
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
