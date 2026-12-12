import React, { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/catalog';
import { PageBanner } from '../components/PageBanner';
import { FoodImage } from '../components/FoodImage';
import { GalleryItem } from '../types';

export const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Dishes' | 'Kitchen' | 'Combos'>('All');
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const items =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === filter);

  return (
    <>
      <PageBanner
        title="FoodKing Gallery"
        subtitle="A closer look inside our kitchen pass, stone-fired pizza oven, and signature spreads."
        breadcrumb="Gallery"
      />

      <section className="py-12 lg:py-16 bg-[#F7F5F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {(['All', 'Dishes', 'Kitchen', 'Combos'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wide transition-colors ${
                  filter === tab
                    ? 'bg-[#D12525] text-white'
                    : 'bg-white text-[#161618] border border-black/10 hover:bg-black/5'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#161618] text-left shadow-sm hover:shadow-xl transition-all"
              >
                <FoodImage
                  src={item.image}
                  alt={item.title}
                  focalClass={item.focalClass}
                  className="w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-white/15 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#FFB936]">
                    {item.category}
                  </p>
                  <h2 className="font-display text-2xl font-bold uppercase mt-0.5">{item.title}</h2>
                  <p className="text-xs text-white/75 mt-1 line-clamp-1">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <div className="relative max-w-3xl w-full bg-[#161618] rounded-2xl overflow-hidden border border-white/10">
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-lg bg-black/60 text-white hover:bg-[#D12525] flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="aspect-[16/10] bg-black">
              <FoodImage src={selected.image} alt={selected.title} className="w-full h-full" />
            </div>
            <div className="p-5 text-white">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FFB936]">
                {selected.category}
              </p>
              <h3 className="font-display text-2xl font-bold uppercase mt-0.5">{selected.title}</h3>
              <p className="text-sm text-white/75 mt-1">{selected.caption}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
