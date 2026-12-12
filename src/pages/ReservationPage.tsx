import React from 'react';
import { CalendarCheck, Clock, MapPin, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageBanner } from '../components/PageBanner';
import { ReservationForm } from '../components/ReservationForm';

export const ReservationPage: React.FC = () => {
  const { reservations } = useStore();

  return (
    <>
      <PageBanner
        title="Table Reservation"
        subtitle="Book a booth for lunch, dinner, or weekend celebrations with instant confirmation."
        breadcrumb="Reservation"
      />

      <section className="py-12 lg:py-16 bg-[#F7F5F2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                Icon: Clock,
                title: 'Dining Hours',
                detail: 'Monday – Sunday: 11:00 AM to 11:30 PM',
              },
              {
                Icon: MapPin,
                title: 'Flagship Location',
                detail: '482 Culinary Avenue, Indiranagar, Bengaluru',
              },
              {
                Icon: Phone,
                title: 'Group Bookings (10+)',
                detail: 'Call +91 80 4120 7788 for private dining rooms',
              },
            ].map(({ Icon, title, detail }) => (
              <div key={title} className="bg-white rounded-2xl p-6 border border-black/8">
                <Icon className="w-6 h-6 text-[#D12525] mb-3" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold uppercase text-[#161618]">{title}</h2>
                <p className="text-sm text-[#6B6B73] mt-1">{detail}</p>
              </div>
            ))}
          </div>

          <ReservationForm compact />

          {reservations.length > 0 && (
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-black/8">
              <h2 className="font-display text-2xl font-bold uppercase text-[#161618] flex items-center gap-2 mb-4">
                <CalendarCheck className="w-5 h-5 text-[#D12525]" aria-hidden="true" />
                Your Saved Reservations
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {reservations.map((res) => (
                  <div key={res.id} className="p-4 rounded-xl bg-[#F7F5F2] border border-black/5 text-sm">
                    <div className="flex justify-between font-bold text-[#161618]">
                      <span>{res.name}</span>
                      <span className="text-[#D12525] tabular-nums">{res.id}</span>
                    </div>
                    <p className="text-xs text-[#6B6B73] mt-1 tabular-nums">
                      {res.date} at {res.time} · {res.guests}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
