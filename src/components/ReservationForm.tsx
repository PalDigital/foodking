import React, { useState } from 'react';
import { Calendar, CheckCircle2, Clock, Users } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Reservation } from '../types';

export const ReservationForm: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { addReservation } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('19:30');
  const [guests, setGuests] = useState('2 Guests');
  const [specialRequest, setSpecialRequest] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<Reservation | null>(null);

  const todayStr = new Date().toISOString().split('T')[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim() || !date || !time || !guests) {
      setError('Please fill in all required reservation details.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid phone number.');
      return;
    }

    setError('');
    const record = addReservation({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      date,
      time,
      guests,
      specialRequest: specialRequest.trim(),
    });
    setConfirmed(record);
    setName('');
    setPhone('');
    setEmail('');
    setSpecialRequest('');
  };

  const formContent = (
    <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl border border-black/8">
      {confirmed ? (
        <div className="py-8 text-center">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
          </div>
          <h3 className="font-display text-3xl font-extrabold uppercase text-[#161618]">
            Table Reserved!
          </h3>
          <p className="mt-2 text-sm text-[#6B6B73] max-w-md mx-auto">
            Confirmation <strong className="text-[#161618] tabular-nums">{confirmed.id}</strong> for{' '}
            <strong>{confirmed.guests}</strong> on{' '}
            <strong className="tabular-nums">{confirmed.date}</strong> at{' '}
            <strong className="tabular-nums">{confirmed.time}</strong> has been saved for{' '}
            <strong>{confirmed.name}</strong>.
          </p>
          <button
            type="button"
            onClick={() => setConfirmed(null)}
            className="mt-6 px-6 py-2.5 rounded-lg bg-[#161618] hover:bg-[#D12525] text-white text-xs font-bold uppercase tracking-wide transition-colors"
          >
            Make Another Booking
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D12525] mb-1.5">
              Instant Table Confirmation
            </p>
            <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#161618]">
              Need a Booking? Reserve Your Table!
            </h3>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 px-4 py-3 rounded-lg bg-[#D12525]/10 text-[#D12525] text-sm font-medium"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label htmlFor="res-name" className="block text-xs font-semibold text-[#1A1A1A] mb-1.5">
                Customer Name *
              </label>
              <input
                id="res-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rohan Deshmukh"
                className="w-full px-4 py-2.5 rounded-lg border border-black/15 text-sm text-[#161618] focus:outline-none focus:border-[#D12525]"
              />
            </div>

            <div>
              <label htmlFor="res-phone" className="block text-xs font-semibold text-[#1A1A1A] mb-1.5">
                Phone Number *
              </label>
              <input
                id="res-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98450 11223"
                className="w-full px-4 py-2.5 rounded-lg border border-black/15 text-sm text-[#161618] focus:outline-none focus:border-[#D12525]"
              />
            </div>

            <div>
              <label htmlFor="res-email" className="block text-xs font-semibold text-[#1A1A1A] mb-1.5">
                Email Address *
              </label>
              <input
                id="res-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-lg border border-black/15 text-sm text-[#161618] focus:outline-none focus:border-[#D12525]"
              />
            </div>

            <div>
              <label htmlFor="res-date" className="block text-xs font-semibold text-[#1A1A1A] mb-1.5">
                Reservation Date *
              </label>
              <div className="relative">
                <input
                  id="res-date"
                  type="date"
                  min={todayStr}
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-black/15 text-sm text-[#161618] focus:outline-none focus:border-[#D12525]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="res-time" className="block text-xs font-semibold text-[#1A1A1A] mb-1.5">
                Reservation Time *
              </label>
              <select
                id="res-time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-black/15 text-sm text-[#161618] bg-white focus:outline-none focus:border-[#D12525]"
              >
                {['12:00', '13:30', '15:00', '18:30', '19:30', '20:30', '21:30', '22:15'].map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="res-guests" className="block text-xs font-semibold text-[#1A1A1A] mb-1.5">
                Number of Guests *
              </label>
              <select
                id="res-guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-black/15 text-sm text-[#161618] bg-white focus:outline-none focus:border-[#D12525]"
              >
                {['1 Guest', '2 Guests', '4 Guests', '6 Guests', '8+ Party Table'].map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="res-notes" className="block text-xs font-semibold text-[#1A1A1A] mb-1.5">
              Special Request (Optional)
            </label>
            <textarea
              id="res-notes"
              rows={2}
              value={specialRequest}
              onChange={(e) => setSpecialRequest(e.target.value)}
              placeholder="Birthday dessert, outdoor booth, allergy notes..."
              className="w-full px-4 py-2.5 rounded-lg border border-black/15 text-sm text-[#161618] focus:outline-none focus:border-[#D12525]"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#6B6B73]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#D12525]" aria-hidden="true" /> Open Daily
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#D12525]" aria-hidden="true" /> 11 AM – 11:30 PM
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#D12525]" aria-hidden="true" /> Private Booths Available
              </span>
            </div>

            <button
              type="submit"
              className="px-8 py-3.5 rounded-lg bg-[#D12525] hover:bg-[#B01C1C] text-white text-sm font-bold uppercase tracking-wide transition-colors"
            >
              Book Now
            </button>
          </div>
        </form>
      )}
    </div>
  );

  if (compact) return formContent;

  return (
    <section className="py-16 lg:py-20 bg-[#161618]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">{formContent}</div>
    </section>
  );
};
