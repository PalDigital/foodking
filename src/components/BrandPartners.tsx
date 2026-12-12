import React from 'react';

const PARTNERS = [
  { name: 'Artisan Mills', subtitle: '48-Hr Flour' },
  { name: 'FlameCraft Grill', subtitle: 'Cast Iron' },
  { name: 'FreshFarm Dairy', subtitle: 'Fior di Latte' },
  { name: 'SwiftFleet Express', subtitle: '30-Min Ride' },
  { name: 'Golden Crust Co.', subtitle: 'Sourdough' },
  { name: 'CraftFizz Botanicals', subtitle: 'Small Batch' },
];

export const BrandPartners: React.FC = () => {
  const repeated = [...PARTNERS, ...PARTNERS];

  return (
    <section className="py-10 bg-white border-y border-black/6 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6B6B73]">
          Trusted Culinary &amp; Delivery Partners
        </p>
      </div>
      <div className="relative overflow-hidden">
        <div className="animate-fk-marquee gap-10 sm:gap-16 items-center px-6">
          {repeated.map((partner, index) => (
            <div
              key={`${partner.name}-${index}`}
              className="flex items-center gap-3 px-6 py-3 rounded-xl bg-[#F7F5F2]/80 border border-black/5 shrink-0 select-none"
            >
              <svg
                aria-hidden="true"
                className="w-6 h-6 text-[#D12525] shrink-0"
                viewBox="0 0 24 24"
                fill="none"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
                <path d="M8 12H16M12 8V16" stroke="#F58220" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <div>
                <p className="font-display text-lg font-bold uppercase tracking-wide text-[#161618] leading-none">
                  {partner.name}
                </p>
                <p className="text-[11px] text-[#6B6B73] mt-0.5">{partner.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
