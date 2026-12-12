import React from 'react';
import { Link } from 'react-router-dom';
import { Award, ChefHat, Clock, Users } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { AboutSection } from '../components/AboutSection';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Newsletter } from '../components/Newsletter';

export const AboutPage: React.FC = () => {
  return (
    <>
      <PageBanner
        title="About FoodKing"
        subtitle="Fifteen years of open-flame craft, 48-hour fermented doughs, and warm neighborhood hospitality."
        breadcrumb="About Us"
      />

      <AboutSection />

      {/* Kitchen Milestones */}
      <section className="py-14 bg-[#161618] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { Icon: Award, value: '15+ Years', label: 'Culinary Heritage Since 2011' },
              { Icon: Users, value: '120,000+', label: 'Happy Dine-In & Delivery Guests' },
              { Icon: ChefHat, value: '24-Hour', label: 'Spiced Buttermilk Brining' },
              { Icon: Clock, value: '28 Mins', label: 'Average Express Delivery Time' },
            ].map(({ Icon, value, label }) => (
              <div key={label} className="p-5 rounded-2xl bg-white/[0.04] border border-white/10">
                <Icon className="w-7 h-7 text-[#FFB936] mx-auto mb-3" aria-hidden="true" />
                <p className="font-display text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
                  {value}
                </p>
                <p className="text-xs sm:text-sm text-white/70 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />

      <section className="py-14 bg-[#F7F5F2] text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#161618]">
            Ready To Taste The Craft?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6B6B73]">
            Reserve a table in our dining room or order piping-hot dishes straight to your door.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/shop"
              className="px-7 py-3.5 rounded-lg bg-[#D12525] hover:bg-[#B01C1C] text-white text-sm font-bold uppercase tracking-wide transition-colors"
            >
              Order Online
            </Link>
            <Link
              to="/reservation"
              className="px-7 py-3.5 rounded-lg bg-[#161618] hover:bg-black text-white text-sm font-bold uppercase tracking-wide transition-colors"
            >
              Book a Table
            </Link>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
};
