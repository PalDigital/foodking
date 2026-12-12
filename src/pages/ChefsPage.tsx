import React from 'react';
import { Link } from 'react-router-dom';
import { ChefHat } from 'lucide-react';
import { CHEFS } from '../data/catalog';
import { PageBanner } from '../components/PageBanner';
import { ReservationForm } from '../components/ReservationForm';

export const ChefsPage: React.FC = () => {
  return (
    <>
      <PageBanner
        title="Meet Our Chefs"
        subtitle="The culinary leaders behind FoodKing’s 24-hour marinades, cast-iron smash burgers, and wood-fired sourdough."
        breadcrumb="Our Chefs"
      />

      <section className="py-14 lg:py-20 bg-[#F7F5F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CHEFS.map((chef) => (
              <article
                key={chef.id}
                className="bg-white rounded-2xl border border-black/8 overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Bespoke Editorial Chef Emblem Header */}
                <div
                  className="p-8 flex flex-col items-center justify-center text-white relative"
                  style={{ backgroundColor: chef.accentColor }}
                >
                  <div className="w-24 h-24 rounded-full bg-white/15 border-2 border-white/40 flex items-center justify-center mb-3">
                    <span className="font-display text-3xl font-extrabold tracking-wide">
                      {chef.initials}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90">
                    <ChefHat className="w-3.5 h-3.5" aria-hidden="true" />
                    {chef.experience}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#D12525]">
                    {chef.role}
                  </p>
                  <h2 className="font-display text-2xl font-extrabold uppercase text-[#161618] mt-1">
                    {chef.name}
                  </h2>
                  <p className="mt-3 text-sm text-[#6B6B73] leading-relaxed flex-1">
                    {chef.bio}
                  </p>

                  <div className="mt-5 pt-4 border-t border-black/8 text-xs space-y-1.5">
                    <p className="text-[#6B6B73]">
                      <strong className="text-[#161618]">Specialty:</strong> {chef.specialty}
                    </p>
                    <p className="text-[#6B6B73]">
                      <strong className="text-[#161618]">Signature:</strong> {chef.signatureDish}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#D12525] hover:bg-[#B01C1C] text-white text-sm font-bold uppercase tracking-wide transition-colors"
            >
              Explore Chef Signatures
            </Link>
          </div>
        </div>
      </section>

      <ReservationForm />
    </>
  );
};
